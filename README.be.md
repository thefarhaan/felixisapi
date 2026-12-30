<div align="center">

# FelixisAPI

**10,1 мільярда токенаў у месяц. 87 бясплатных LLM-правайдэраў. 1313 бясплатных мадэльных эндпоінтаў. Адзін OpenAI-сумяшчальны эндпоінт.**

Аб’ядноўвайце бясплатныя тарыфы дзясяткаў правайдэраў, а таксама ўласныя OpenAI-сумяшчальныя эндпоінты для чату, эмбедынгаў, відарысаў і аўдыя ў адным API па адрасе `/v1`. Ключы захоўваюцца ў зашыфраваным выглядзе. Маршрутызатар выбірае найлепшую даступную мадэль для кожнага запыту, пераключаецца на наступнага правайдэра, калі ў бягучага скончыўся ліміт, і ўлічвае выкарыстанне кожнага ключа, каб вы заставаліся ў межах усіх бясплатных лімітаў.

[![CI](https://github.com/thefarhaan/felixisapi/actions/workflows/ci.yml/badge.svg)](https://github.com/thefarhaan/felixisapi/actions/workflows/ci.yml)
[![GitHub stars](https://img.shields.io/github/stars/thefarhaan/felixisapi?style=flat&logo=github&color=yellow)](https://github.com/thefarhaan/felixisapi/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#уклад-у-праект)
[![Docker image](https://img.shields.io/badge/ghcr.io-felixisapi-2496ED?logo=docker&logoColor=white)](https://github.com/thefarhaan/felixisapi/pkgs/container/felixisapi)
[![Ask DeepWiki](https://img.shields.io/badge/DeepWiki-Ask-blue)](https://deepwiki.com/thefarhaan/felixisapi)

**[felixisapi.co](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=repository&utm_content=readme_top)** · поўны каталог: 736 сямействаў мадэлей і 1313 бясплатных эндпоінтаў

[English](README.md) · [简体中文](README.zh-cn.md) · [العربية](README.ar.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [廣東話](README.zh-HK.md) · [한국어](README.ko.md) · [O'zbekcha](README.uz.md) · **Беларуская**

Беларускі пераклад можа абнаўляцца з затрымкай. Самую актуальную інфармацыю глядзіце ў англійскім [README](README.md).

<p align="center">
  <a href="https://github.com/thefarhaan/felixisapi/releases/latest"><img src="repo-assets/badges/macos.svg" height="48" alt="Download for macOS"></a>
  <a href="https://github.com/thefarhaan/felixisapi/releases/latest"><img src="repo-assets/badges/windows.svg" height="48" alt="Download for Windows"></a>
  <a href="docs/en/install/01-install.md#docker-compose"><img src="repo-assets/badges/docker.svg" height="48" alt="Self-host with Docker"></a>
</p>


Ваш маршрутызатар сам абнаўляе каталог мадэлей з падпісанай стужкі: новыя бясплатныя мадэлі, змены квот і выпраўленні сумяшчальнасці з’яўляюцца без `git pull`. Бясплатныя ўсталёўкі атрымліваюць штомесячны зрэз, таму мадэль трапляе да іх праз 30 дзён пасля з’яўлення ў жывой стужцы; прэміум-маршрутызатары атрымліваюць яе ў той жа дзень.
**[Падключыцеся да жывой стужкі на felixisapi.co](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=premium&utm_content=readme_top#pricing)** ($19/год, адмяніць можна ў любы момант).

</div>

---

## Змест

- [Навошта гэта патрэбна](#навошта-гэта-патрэбна)
- [Падтрымліваемыя правайдэры](#падтрымліваемыя-правайдэры)
- [Сумяшчальныя CLI і кодзінг-агенты](#сумяшчальныя-cli-і-кодзінг-агенты)
- [Параўнанне з аналагамі](#параўнанне-з-аналагамі)
- [Магчымасці](#магчымасці)
- [Хуткі старт](#хуткі-старт)
- [Дэсктопная праграма](#дэсктопная-праграма)
- [Праца з OpenAI-сумяшчальнымі кліентамі](#праца-з-openai-сумяшчальнымі-кліентамі)
- [Мовы](#мовы)
- [Прэміум (жывы каталог)](#прэміум-жывы-каталог)
- [Выкарыстанне API](#выкарыстанне-api)
- [Скрыншоты](#скрыншоты)
- [Як гэта працуе](#як-гэта-працуе)
- [FAQ](#faq)
- [Абмежаванні](#абмежаванні)
- [Уклад у праект](#уклад-у-праект)
- [Адмова ад адказнасці](#адмова-ад-адказнасці)

**Кіраўніцтвы:** [Усталёўка і разгортванне](docs/en/install/01-install.md) · [Даведнік па API](docs/en/api/01-rest-api.md) · [Кліенты і кодзінг-агенты](docs/en/clients/01-agent-clients.md) · [Сцісканне промптаў](docs/en/compression/01-compression-pipeline.md) · [Архітэктура і ўнутраная будова](docs/en/architecture/00-high-level-index.md) · [Індэкс дакументацыі](docs/en/README.md) · [Даведнік кантрыбутара](CONTRIBUTING.md)

## Навошта гэта патрэбна

Сёння кожная сур’ёзная AI-лабараторыя прапануе бясплатны тарыф: некалькі мільёнаў токенаў у месяц, некалькі тысяч запытаў у дзень. Сам па сабе кожны тарыф — цацка. Але разам яны складаюцца прыкладна ў **10,1 мільярда токенаў у месяц** працоўнай магутнасці інферэнсу ў **736 сем’ях мадэлей / 1313 эндпоінтах правайдэраў** — ад малых і хуткіх да цалкам дастойных.

Праблема ў тым, што збіраць іх уручную цяжка: восемдзесят сем розных SDK, восемдзесят сем розных лімітаў, восемдзесят сем месцаў, дзе запыт можа не пройсці. FelixisAPI зводзіць усё гэта ў адзін OpenAI-сумяшчальны эндпоінт. Накіруйце любую OpenAI-бібліятэку на ваш лакальны сервер — і запыты празрыста маршрутызуюцца праз тых правайдэраў, для якіх вы дадалі ключы.

А бясплатныя тарыфы змяняюцца штотыдзень: правайдэры запускаюць мадэлі, здымаюць іх з падтрымкі і змяняюць квоты без папярэджання. FelixisAPI сочыць за ўсім гэтым за вас. Маршрутызатар сам цягне падпісаны каталог мадэлей з [felixisapi.co](https://felixisapi.co), таму ваша ўсталёўка не адстае без `git pull`. Як хутка яна не адстае — глядзіце ў раздзеле [Прэміум (жывы каталог)](#прэміум-жывы-каталог).

![Бясплатны тарыф у суме — ~10,1 млрд токенаў бясплатнага інферэнсу ў месяц у 87 правайдэраў](repo-assets/free-tier.png)

## Падтрымліваемыя правайдэры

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

<i>… і яшчэ 75 бясплатных правайдэраў</i>

</div>

Таксама ёсць **ўласны** правайдэр: на старонцы Keys можна падключыць мадэлі для чату, эмбедынгаў, відарысаў або аўдыя з любога OpenAI-сумяшчальнага эндпоінта (llama.cpp, LM Studio, vLLM, лакальны Ollama або выдалены шлюз).

Поўны, заўсёды актуальны спіс — на **[felixisapi.co/models](https://felixisapi.co/models.html)** з лімітамі запытаў для кожнай мадэлі, кантэкстнымі вокнамі і бюджэтамі бясплатных токенаў. [@ignamiranda](https://github.com/ignamiranda) правёў аўдыт падтрымкі vision і выкліку інструментаў, а [@Zcross091](https://github.com/Zcross091) прапанаваў [трохстанавы экспарт каталога](https://github.com/thefarhaan/felixisapi/pull/2329).

## Сумяшчальныя CLI і кодзінг-агенты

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

<i>… а таксама Continue, Goose, Qwen Code, Kilo Code, Crush, Zed, JetBrains AI, DeepSeek Harness, MiMo Code, AtomCode, OpenClaw, Hermes Agent, Pi, Reasonix, ZCode і любы кліент з падтрымкай OpenAI, Anthropic, Gemini або Ollama</i>

</div>

Большасць агентаў наладжваюцца адной камандай, якая чытае ваш жывы каталог, робіць рэзервовую копію існуючага канфігурацыйнага файла і зліваецца з ім:

```bash
npx felixisapi setup-claude --url http://localhost:3001 --api-key <unified-key>
```

**[Усе падтрымліваемыя агенты і каманды наладкі →](docs/en/clients/02-supported-agents.md)** · [Рэцэпты для асобных інструментаў, MCP-сервер і URL-токены →](docs/en/clients/01-agent-clients.md)

## Параўнанне з аналагамі

![Параўнанне магчымасцяў з OpenRouter, LiteLLM і Portkey](repo-assets/comparison.png)

Паводле публічнай дакументацыі, ліпень 2026 г. — выпраўленні вітаюцца.

## Магчымасці

![Агляд магчымасцяў](repo-assets/features.png)

- **Усе OpenAI-падобныя інтэрфейсы** — `/v1/chat/completions`, `/v1/responses` (патрэбны Codex CLI), `/v1/completions` (аўтадапаўненне ў рэдактары), `/v1/images/generations`, `/v1/videos/generations`, `/v1/audio/speech`, `/v1/audio/transcriptions`, `/v1/embeddings` і `/v1/models` — са streaming і без яго, з афіцыйных SDK або любога OpenAI-сумяшчальнага кліента. [Даведнік па API →](docs/en/api/01-rest-api.md)
- **Anthropic Messages API** — `/v1/messages` размаўляе на фармаце Anthropic праз той жа маршрутызатар, таму **Claude Code** і афіцыйныя SDK Anthropic працуюць з вашым бясплатным пулам. [Падрабязнасці →](docs/en/api/01-rest-api.md#anthropic--claude-clients) Назвы мадэлей Claude — гэта псеўданімы для маршрутызацыі, а не доказ таго, што адказ згенераваў Claude ад Anthropic. Па змаўчанні адказ піша бясплатная мадэль з вашага пула, пакуль вы не замацуеце сямейства за правайдэрам, які падае сапраўдную мадэль Claude. Поле `model` у адказе Anthropic паказвае мадэль, выбраную для паспяховага маршруту. Загаловак `X-Routed-Via` дадае пару правайдэр/мадэль. [@Claven07](https://github.com/Claven07) унёс [справаздачнасць аб абслугоўвальнай мадэлі](https://github.com/thefarhaan/felixisapi/pull/2320) пасля [паведамлення @hamzamas002022-wq](https://github.com/thefarhaan/felixisapi/issues/2257).
- **Натыўныя інтэрфейсы Gemini і Ollama** — Gemini CLI можа выкарыстоўваць `/v1beta` (`generateContent`, streaming, падлік токенаў, мадэлі), а эмуляцыя Ollama (уключаецца па жаданні) аддае NDJSON для chat/generate, tags, метаданых і эмбедынгаў для Zed, JetBrains і іншых кліентаў лакальных мадэлей.
- **Fusion (сінтэз некалькіх мадэлей)** — запытайце віртуальную мадэль `fusion`, і маршрутызатар паралельна адпраўляе ваш промпт панэлі розных бясплатных мадэлей, а мадэль-суддзя сінтэзуе адзіны адказ з чарнавікоў. [Падрабязнасці →](docs/en/api/01-rest-api.md#fusion-multi-model-synthesis)
- **Генерацыя відарысаў, відэа і маўлення** — `/v1/images/generations`, `/v1/videos/generations` і `/v1/audio/speech` маршрутызуюцца праз правайдэраў, якія падаюць медыямадэлі; відарысы і маўленне таксама прымаюць уласныя OpenAI-сумяшчальныя медыя-эндпоінты. Відэазадачы нармалізуюцца для сінхронных правайдэраў і правайдэраў з чаргой і вяртаюць гатовы MP4.
- **Выклік інструментаў і структураваныя адказы** — OpenAI-падобныя `tools` праходзяць праз правайдэраў туды і назад (выклікі інструментаў, вернутыя звычайным тэкстам, пераўтвараюцца ў сапраўдныя `tool_calls`), а таксама `response_format`, `seed`, `logprobs`, штрафы і астатнія параметры сэмплявання перадаюцца для кожнага правайдэра.
- **Разумная маршрутызацыя, сем стратэгій** — жывыя ацэнкі хуткасці, магчымасцяў і надзейнасці кожнай мадэлі ранжыруюць ваш ланцужок; аўтаматычны fallover паўтарае запыт на наступнай мадэлі пры 429/5xx з перыядамі астуджэння і ратацыяй ключоў. [Маршрутызацыя падрабязна →](docs/en/architecture/00-high-level-index.md#how-it-works)
- **Адзіныя мадэлі і прафілі** — адна і тая ж мадэль у некалькіх правайдэраў аб’ядноўваецца ў адзін запіс са строгім fallover усярэдзіне групы; менаваныя ланцужкі рэзервовых мадэлей (кодзінг-ланцужок, vision-ланцужок) пераключаюцца з дашборда або на ўзроўні запыту праз `auto:<profile>`, а ўласныя ланцужкі можна перайменаваць прама ў менеджары ланцужкоў.
- **Улік лімітаў для кожнага ключа** — лічыльнікі RPM/RPD/TPM/TPD для кожнай камбінацыі `(platform, model, key)`, якія вывучаюць ліміты, пра якія паведамляюць правайдэры, таму маршрутызацыя заўсёды застаецца ў межах усіх абмежаванняў.
- **Каталог мадэлей, што абнаўляецца сам** — маршрутызатар двойчы на дзень сінхранізуе падпісаны каталог з felixisapi.co: новыя мадэлі, змены квот і выпраўленні асаблівасцяў правайдэраў прыходзяць аўтаматычна. Бясплатныя ўсталёўкі сочаць за штомесячным зрэзам: кожная мадэль трапляе ў яго праз 30 дзён пасля з’яўлення ў жывой стужцы; прэміум-маршрутызатары атрымліваюць яе ў той жа дзень. [Прэміум →](#прэміум-жывы-каталог)
- **Ліпкія сесіі і перадача кантэксту** — размовы застаюцца на адной мадэлі 30 хвілін; неабавязковая кампактная нататка пры перадачы захоўвае сувязнасць размовы, калі пераключэнне ў сярэдзіне чату ўсё ж адбываецца. [Падрабязнасці →](docs/en/clients/01-agent-clients.md#context-handoff)
- **Сцісканне промптаў (па жаданні)** — агульны канвеер запытаў, які пры збоі прапускае запыт далей, умее дэдуплікаваць промпты, фільтраваць вывад інструментаў, сціскаць паўторныя JSON і абразаць састарэлы кантэкст перад пошукам у кэшы і маршрутызацыяй. [Падрабязнасці →](docs/en/compression/01-compression-pipeline.md)
- **Зашыфраваныя ключы, адзін токен вонкі** — ключы правайдэраў шыфруюцца AES-256-GCM у SQLite і расшыфроўваюцца ў памяці пры кожным запыце; вашы праграмы бачаць толькі адзін уніфікаваны bearer-токен `felixisapi-…`.
- **Адмінскі дашборд і аналітыка** — React-інтэрфейс для кіравання ключамі, змены парадку ланцужка, playground і аналітыкі p50/p95/TTFT за перыяды ад 24 гадзін да 90 дзён; доступ па лагіне, цёмная і светлая тэмы, [60 моў](#мовы).
- **MCP-сервер, гатовы да ChatGPT, і інтэрактыўная дакументацыя** — ChatGPT і іншыя MCP-кліенты праз `/mcp` могуць выклікаць інферэнс FelixisAPI, глядзець спіс даступных мадэлей, правяраць стан правайдэраў, выкарыстанне, кэш і метаданыя маршрутызацыі, а таксама кіраваць стратэгіяй маршрутызацыі; праглядальнік OpenAPI без залежнасцяў даступны па адрасе `/v1/docs`. [ChatGPT і кодзінг-агенты →](docs/en/clients/01-agent-clients.md#mcp-server)
- **Зручнасці для эксплуатацыі** — кэш адказаў (па жаданні), зашыфраваныя рэзервовыя копіі БД, перыядычныя праверкі стану ключоў, масавы імпарт/экспарт ключоў, дэкларатыўная канфігурацыя пры запуску. [Усталёўка і разгортванне →](docs/en/install/01-install.md)
- **Працуе ўсюды, дзе працуе Node 20+** — Windows, macOS, серверы Linux або невялікі ARM-кампутар (уключна з Raspberry Pi). ~40 МБ RSS у спакоі пад PM2 / systemd / любым наглядальнікам на ваш выбар.

Сфера ўжывання наўмысна вузкая — глядзіце, [што пакуль не падтрымліваецца](docs/en/architecture/00-high-level-index.md#not-yet-supported).

## Хуткі старт

**Адна каманда** (патрэбен Docker — стварае `~/felixisapi`, генеруе ключ шыфравання, цягне вобраз і запускае кантэйнер):

```bash
curl -fsSL https://felixisapi.co/install.sh | bash
```

Хочаце прачытаць, перш чым перадаваць у bash? [Скрыпт тут](https://felixisapi.co/install.sh). Паўторны запуск бяспечны: ваш `.env` (і ключ шыфравання) захоўваецца, а кантэйнер абнаўляецца да `:latest`.

Адкрыйце http://localhost:3001, дадайце ключы правайдэраў на старонцы **Keys**, паставьце **Fallback Chain** у патрэбным вам парадку і возьміце ваш уніфікаваны API-ключ у загалоўку старонкі **Keys**. Менавіта на гэты ключ вы накіроўваеце свой OpenAI SDK.

Першае наведванне стварае акаўнт дашборда. Стандартная ўсталёўка публікуе порт толькі на гэтай машыне (`127.0.0.1`), таму браўзер на гэтай машыне стварае акаўнт без кода. Калі порт адкрыты для вашай лакальнай сеткі (`HOST_BIND=0.0.0.0`), вы запускаеце звычайны `docker run` або перад серверам стаіць reverse proxy, форма просіць аднаразовы код наладкі. Сервер выводзіць яго ў свой лог пры запуску: прачытайце яго праз `docker compose logs felixisapi`. Ранейшая ўсталёўка захоўвае свой стары `docker-compose.yml` і просіць код, пакуль гэты файл не будзе абноўлены.


Усё астатняе — Docker Compose, лакальная распрацоўка, дэкларатыўная канфігурацыя пры запуску, прадакшн-зборкі, доступ з лакальнай сеткі і рэзервовыя копіі — у **[docs/en/install/01-install.md](docs/en/install/01-install.md)**.

## Дэсктопная праграма

Натыўная праграма для радка меню жыве ў [`desktop/`](./desktop): увесь маршрутызатар і дашборд працуюць лакальна з вашага трэя, а шклянае ўсплывальнае акно паказвае статыстыку запытаў у рэжыме рэальнага часу.

![Дэсктопная праграма FelixisAPI](repo-assets/desktop.png)


**Windows без Store:** калі Store не ўсталёўвае праграму (напрыклад, «Something went wrong»), адкрыйце [апошні рэліз](https://github.com/thefarhaan/felixisapi/releases/latest) і спампуйце `FelixisAPI-Setup-<version>.exe` (інсталятар, абнаўляецца сам) або `FelixisAPI-<version>-win.zip` (партатыўная версія: распакуйце і запусціце `FelixisAPI.exe`). Абодва файлы без подпісу, таму Windows SmartScreen або Defender могуць папярэдзіць вас. Праверце SHA-256 хэш файла перад запускам або аднаўленнем: гл. [Папярэджанні бяспекі Windows і праверка спампоўкі](docs/en/install/04-windows-warnings.md). У Smart App Control няма выключэнняў для асобных праграм: калі ён іх блакуе, скарыстайцеся зборкай са Store або [Docker](docs/en/install/01-install.md#docker-compose).

Для macOS 12 Monterey і навейшых выберыце **arm64 (Apple Silicon)** або **x64 (Intel)**. Абедзве зборкі для Mac таксама даступныя ў выглядзе ZIP.

## Праца з OpenAI-сумяшчальнымі кліентамі

Працуе ўсё, што можа звяртацца да OpenAI-сумяшчальнага базавага URL: пазначце `http://localhost:3001/v1` і ўніфікаваны ключ з дашборда. Кожны генератар падтрымлівае `--dry-run`; `npx felixisapi launch` (Claude Code) і `launch-codex` (Codex) наогул не пакідаюць уліковыя даныя ў канфігурацыйных файлах. Маршрутызатар таксама працуе як MCP-сервер, які вашы агенты могуць даследаваць падчас сесіі.

**ChatGPT** падключаецца да таго ж лакальнага маршрутызатара праз прыватны Secure MCP Tunnel.
MCP-інструмент `ask_felixisapi` накіроўвае задачу, запытаную ChatGPT, праз `/v1/chat/completions`
і вяртае адказ разам з метаданымі аб абслугоўвальнай мадэлі, fallback, кэшы, выкананні і токенах.
Базавы URL і bearer-аўтэнтыфікацыя налады ў канфігурацыі tunnel-кліента; мадэль па змаўчанні
задаецца праз `MCP_INFERENCE_DEFAULT_MODEL` (`auto`, калі не зададзена). Ключ не павінен
трапляць ні ў Git, ні ў MCP URL. **[Наладка ChatGPT →](docs/en/clients/01-agent-clients.md#chatgpt-private-secure-mcp-tunnel)**

Ключамі правайдэраў можна кіраваць і з тэрмінала — з токенам сесіі дашборда (`FELIXISAPI_DASHBOARD_TOKEN` або `--token`): `npx felixisapi keys add|list|remove|test <platform>`, дзе `keys test` паўторна правярае захаваныя ключы. Глядзіце [cli/README.md](cli/README.md#provider-keys).

FelixisAPI па задуме працуе лакальна і разлічаны на аднаго карыстальніка. Ключы вашых правайдэраў застаюцца ў вашай базе SQLite ў зашыфраваным выглядзе, а запыты ідуць з вашай машыны непасрэдна да ўключаных вамі апстрым-правайдэраў.

## Мовы

Дашборд даступны на **60 мовах** (меню ў трэі дэсктопнай праграмы — на 6). Пры першай
загрузцы інтэрфейс сам вызначае мову вашага браўзера/сістэмы, а пераключыць яе можна ў
любы момант праз **⋯ → Settings**; выбар запамінаецца. Мовы з напрамкам справа налева
(العربية, עברית, فارسی, اردو) аўтаматычна люстэркава разварочваюць увесь макет, а загружаецца
толькі слоўнік актыўнай мовы — астатнія не расходуюць ваш трафік.

<img src="https://flagcdn.com/24x18/us.png" srcset="https://flagcdn.com/48x36/us.png 2x" width="24" height="18" alt="United States" title="United States"> <img src="https://flagcdn.com/24x18/cn.png" srcset="https://flagcdn.com/48x36/cn.png 2x" width="24" height="18" alt="China" title="China"> <img src="https://flagcdn.com/24x18/es.png" srcset="https://flagcdn.com/48x36/es.png 2x" width="24" height="18" alt="Spain" title="Spain"> <img src="https://flagcdn.com/24x18/fr.png" srcset="https://flagcdn.com/48x36/fr.png 2x" width="24" height="18" alt="France" title="France"> <img src="https://flagcdn.com/24x18/br.png" srcset="https://flagcdn.com/48x36/br.png 2x" width="24" height="18" alt="Brazil" title="Brazil"> <img src="https://flagcdn.com/24x18/it.png" srcset="https://flagcdn.com/48x36/it.png 2x" width="24" height="18" alt="Italy" title="Italy"> <img src="https://flagcdn.com/24x18/in.png" srcset="https://flagcdn.com/48x36/in.png 2x" width="24" height="18" alt="India" title="India"> <img src="https://flagcdn.com/24x18/sa.png" srcset="https://flagcdn.com/48x36/sa.png 2x" width="24" height="18" alt="Saudi Arabia" title="Saudi Arabia"> <img src="https://flagcdn.com/24x18/bd.png" srcset="https://flagcdn.com/48x36/bd.png 2x" width="24" height="18" alt="Bangladesh" title="Bangladesh"> <img src="https://flagcdn.com/24x18/ru.png" srcset="https://flagcdn.com/48x36/ru.png 2x" width="24" height="18" alt="Russia" title="Russia"> <img src="https://flagcdn.com/24x18/pk.png" srcset="https://flagcdn.com/48x36/pk.png 2x" width="24" height="18" alt="Pakistan" title="Pakistan"> <img src="https://flagcdn.com/24x18/id.png" srcset="https://flagcdn.com/48x36/id.png 2x" width="24" height="18" alt="Indonesia" title="Indonesia"> <img src="https://flagcdn.com/24x18/de.png" srcset="https://flagcdn.com/48x36/de.png 2x" width="24" height="18" alt="Germany" title="Germany"> <img src="https://flagcdn.com/24x18/jp.png" srcset="https://flagcdn.com/48x36/jp.png 2x" width="24" height="18" alt="Japan" title="Japan"> <img src="https://flagcdn.com/24x18/ke.png" srcset="https://flagcdn.com/48x36/ke.png 2x" width="24" height="18" alt="Kenya" title="Kenya"> <img src="https://flagcdn.com/24x18/tr.png" srcset="https://flagcdn.com/48x36/tr.png 2x" width="24" height="18" alt="Türkiye" title="Türkiye"> <img src="https://flagcdn.com/24x18/vn.png" srcset="https://flagcdn.com/48x36/vn.png 2x" width="24" height="18" alt="Vietnam" title="Vietnam"> <img src="https://flagcdn.com/24x18/kr.png" srcset="https://flagcdn.com/48x36/kr.png 2x" width="24" height="18" alt="South Korea" title="South Korea"> <img src="https://flagcdn.com/24x18/ir.png" srcset="https://flagcdn.com/48x36/ir.png 2x" width="24" height="18" alt="Iran" title="Iran"> <img src="https://flagcdn.com/24x18/th.png" srcset="https://flagcdn.com/48x36/th.png 2x" width="24" height="18" alt="Thailand" title="Thailand"> <img src="https://flagcdn.com/24x18/pl.png" srcset="https://flagcdn.com/48x36/pl.png 2x" width="24" height="18" alt="Poland" title="Poland"> <img src="https://flagcdn.com/24x18/ua.png" srcset="https://flagcdn.com/48x36/ua.png 2x" width="24" height="18" alt="Ukraine" title="Ukraine"> <img src="https://flagcdn.com/24x18/mm.png" srcset="https://flagcdn.com/48x36/mm.png 2x" width="24" height="18" alt="Myanmar" title="Myanmar"> <img src="https://flagcdn.com/24x18/ro.png" srcset="https://flagcdn.com/48x36/ro.png 2x" width="24" height="18" alt="Romania" title="Romania"> <img src="https://flagcdn.com/24x18/nl.png" srcset="https://flagcdn.com/48x36/nl.png 2x" width="24" height="18" alt="Netherlands" title="Netherlands"> <img src="https://flagcdn.com/24x18/my.png" srcset="https://flagcdn.com/48x36/my.png 2x" width="24" height="18" alt="Malaysia" title="Malaysia"> <img src="https://flagcdn.com/24x18/ph.png" srcset="https://flagcdn.com/48x36/ph.png 2x" width="24" height="18" alt="Philippines" title="Philippines"> <img src="https://flagcdn.com/24x18/ng.png" srcset="https://flagcdn.com/48x36/ng.png 2x" width="24" height="18" alt="Nigeria" title="Nigeria"> <img src="https://flagcdn.com/24x18/et.png" srcset="https://flagcdn.com/48x36/et.png 2x" width="24" height="18" alt="Ethiopia" title="Ethiopia"> <img src="https://flagcdn.com/24x18/uz.png" srcset="https://flagcdn.com/48x36/uz.png 2x" width="24" height="18" alt="Uzbekistan" title="Uzbekistan"> <img src="https://flagcdn.com/24x18/az.png" srcset="https://flagcdn.com/48x36/az.png 2x" width="24" height="18" alt="Azerbaijan" title="Azerbaijan"> <img src="https://flagcdn.com/24x18/lk.png" srcset="https://flagcdn.com/48x36/lk.png 2x" width="24" height="18" alt="Sri Lanka" title="Sri Lanka"> <img src="https://flagcdn.com/24x18/np.png" srcset="https://flagcdn.com/48x36/np.png 2x" width="24" height="18" alt="Nepal" title="Nepal"> <img src="https://flagcdn.com/24x18/kh.png" srcset="https://flagcdn.com/48x36/kh.png 2x" width="24" height="18" alt="Cambodia" title="Cambodia"> <img src="https://flagcdn.com/24x18/gr.png" srcset="https://flagcdn.com/48x36/gr.png 2x" width="24" height="18" alt="Greece" title="Greece"> <img src="https://flagcdn.com/24x18/cz.png" srcset="https://flagcdn.com/48x36/cz.png 2x" width="24" height="18" alt="Czechia" title="Czechia"> <img src="https://flagcdn.com/24x18/hu.png" srcset="https://flagcdn.com/48x36/hu.png 2x" width="24" height="18" alt="Hungary" title="Hungary"> <img src="https://flagcdn.com/24x18/se.png" srcset="https://flagcdn.com/48x36/se.png 2x" width="24" height="18" alt="Sweden" title="Sweden"> <img src="https://flagcdn.com/24x18/il.png" srcset="https://flagcdn.com/48x36/il.png 2x" width="24" height="18" alt="Israel" title="Israel"> <img src="https://flagcdn.com/24x18/dk.png" srcset="https://flagcdn.com/48x36/dk.png 2x" width="24" height="18" alt="Denmark" title="Denmark"> <img src="https://flagcdn.com/24x18/fi.png" srcset="https://flagcdn.com/48x36/fi.png 2x" width="24" height="18" alt="Finland" title="Finland"> <img src="https://flagcdn.com/24x18/no.png" srcset="https://flagcdn.com/48x36/no.png 2x" width="24" height="18" alt="Norway" title="Norway"> <img src="https://flagcdn.com/24x18/sk.png" srcset="https://flagcdn.com/48x36/sk.png 2x" width="24" height="18" alt="Slovakia" title="Slovakia"> <img src="https://flagcdn.com/24x18/bg.png" srcset="https://flagcdn.com/48x36/bg.png 2x" width="24" height="18" alt="Bulgaria" title="Bulgaria"> <img src="https://flagcdn.com/24x18/hr.png" srcset="https://flagcdn.com/48x36/hr.png 2x" width="24" height="18" alt="Croatia" title="Croatia"> <img src="https://flagcdn.com/24x18/rs.png" srcset="https://flagcdn.com/48x36/rs.png 2x" width="24" height="18" alt="Serbia" title="Serbia"> <img src="https://flagcdn.com/24x18/lt.png" srcset="https://flagcdn.com/48x36/lt.png 2x" width="24" height="18" alt="Lithuania" title="Lithuania"> <img src="https://flagcdn.com/24x18/tw.png" srcset="https://flagcdn.com/48x36/tw.png 2x" width="24" height="18" alt="Taiwan" title="Taiwan"> <img src="https://flagcdn.com/24x18/pt.png" srcset="https://flagcdn.com/48x36/pt.png 2x" width="24" height="18" alt="Portugal" title="Portugal"> <img src="https://flagcdn.com/24x18/ge.png" srcset="https://flagcdn.com/48x36/ge.png 2x" width="24" height="18" alt="Georgia" title="Georgia">

Поўны спіс лакалей знаходзіцца ў
[`client/src/i18n/locale-config.ts`](./client/src/i18n/locale-config.ts).

Першапачатковыя шэсць лакалей правераны людзьмі; навейшыя перакладзены машынай
і паляпшаюцца, калі носьбіты мовы дасылаюць выпраўленні — PR з адным радком
з’яўляецца выдатным першым укладам.

Пераклады знаходзяцца ў [`client/src/i18n/locales/`](./client/src/i18n/locales) у выглядзе
плоскіх JSON-файлаў. Каб выправіць радок, адрэдагуйце значэнне ў JSON-файле лакалі. Каб
дадаць мову, скапіруйце `en.json`, перакладзіце значэнні і зарэгіструйце лакаль у
`client/src/i18n/locale-config.ts` (і ў `desktop/src/i18n.ts` для радкоў трэя); `npm test`
правярае кожную лакаль на адпаведнасць ключоў і плэйсхолдараў — PR вітаюцца.

## Прэміум (жывы каталог)

Маршрутызатар сам падтрымлівае каталог мадэлей актуальным: двойчы на дзень ён цягне
падпісаны каталог з [felixisapi.co](https://felixisapi.co) і прымяняе новыя мадэлі,
змены квот і выпраўленні асаблівасцяў правайдэраў да вашай лакальнай БД. Вашы ўласныя
выбары ўключэння/выключэння і ўласныя правайдэры ніколі не чапаюцца, а кожная
загрузка правяраецца па замацаваным ключы Ed25519, перш чым будзе прынята.

Зараз каталог ахоплівае **87 правайдэраў**, **736 сем’яў мадэлей**, **1313
бясплатных эндпоінтаў правайдэр/мадэль** (1137 для чату, 29 для відарысаў, 41 для аўдыя, 68 эмбедынгаў,
19 транскрыпцый, 6 відэа, 13 decision) і прыкладна **10,1 мільярда токенаў у
месяц** пералічанай бясплатнай магутнасці. Праглядзіце ўвесь набор на
**[felixisapi.co/models](https://felixisapi.co/models.html)**.

Бясплатныя ўсталёўкі цягнуць той жа падпісаны каталог, але са штомесячнага зрэзу: мадэль
трапляе ў яго праз 30 дзён пасля з’яўлення ў жывой стужцы, таму бясплатная зборка
зараз адстае прыкладна на 303 мадэлі. Нічога не заканчваецца і нічога не абмяжоўваецца —
проста прыходзіць пазней.

Прэміум падтрымлівае гэты падпісаны каталог жывым на кожным вашым маршрутызатары. Калі правайдэр
запускае моцную бясплатную мадэль, ціха зніжае квоту або ламае фармат абмену, маршрутызатары
з жывой стужкай атрымліваюць абнаўленне ў той жа дзень, калі мы яго выпускаем.

**[Падключыцеся да жывой стужкі на felixisapi.co →](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=premium&utm_content=readme_bottom#pricing)**

- $19/год або $49 аднаразова, пажыццёва. Аплата праз Stripe; адмяніць можна ў любы момант самастойна.
- Адзін ключ `fla_` пакрывае кожны ваш маршрутызатар: дэсктоп, хатнюю лабараторыю, Raspberry Pi.
- Актывуйце ў дашбордзе ў раздзеле **Premium**; адмяняйце або кіруйце аплатай
  самастойна на [felixisapi.co/manage](https://felixisapi.co/manage).
- Сам маршрутызатар застаецца пад ліцэнзіяй MIT і цалкам бясплатным назаўсёды. Прэміум — гэта толькі
  жывая стужка, і менавіта яна фінансуе штодзённае тэсціраванне мадэлей і суправаджэнне каталога,
  дзякуючы чаму каталог застаецца працоўным.

Сервер каталога ніколі не бачыць вашы промпты, адказы або ключы правайдэраў — маршрутызатар
у любым выпадку застаецца цалкам самастойна размешчаным.

## Выкарыстанне API

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3001/v1",
    api_key="felixisapi-your-unified-key",
)

response = client.chat.completions.with_raw_response.create(
    model="auto",  # let the router pick; or "auto:fast", "auto:smart", a profile, or a model id
    messages=[{"role": "user", "content": "Summarise the fall of Rome in one sentence."}],
)
completion = response.parse()
print(completion.choices[0].message.content)
print("Routed via:", response.headers.get("x-routed-via"))
```

Streaming, стратэгіі маршрутызацыі `auto:*`, выклік інструментаў, увод відарысаў, Google Search grounding ад Gemini, эмбедынгі і інтэрфейс Anthropic Messages — з прыкладамі на curl і Python для кожнага — усё гэта ў **[docs/en/api/01-rest-api.md](docs/en/api/01-rest-api.md)**. Кожны адказ змяшчае загаловак `X-Routed-Via: <platform>/<model>`, каб вы бачылі, які правайдэр сапраўды яго абслужыў. [@Zcross091](https://github.com/Zcross091) унёс [выпраўленне follow-up для 1min.ai](https://github.com/thefarhaan/felixisapi/pull/2330), пра якое паведаміў [@missh4undler](https://github.com/thefarhaan/felixisapi/issues/2315).

## Скрыншоты

### Models

Выберыце стратэгію маршрутызацыі і глядзіце, як штомесячны бюджэт токенаў запаўняецца па ўсім парку правайдэраў. Кожная мадэль паказвае жывыя ацэнкі надзейнасці, хуткасці і інтэлекту — парадак ніжэй і ёсць тое, як запыты маршрутызуюцца прама зараз.

![Старонка Models](repo-assets/models.png)

### Keys

Кіруйце ўліковымі данымі правайдэраў і бярыце ўніфікаваны API-ключ, з якім падключаюцца вашы праграмы. Каля кожнага ключа паказаны індыкатар стану і час апошняй праверкі.

![Старонка Keys](repo-assets/keys.png)

### Playground

Адпраўце chat completion праз маршрутызатар і паглядзіце, які правайдэр яго абслужыў: ID мадэлі і затрымка выводзяцца прама пад паведамленнем. Далучайце файлы кнопкай, перацягваннем або ўстаўкай: відарысы (PNG/JPEG/WebP/GIF) памяншаюцца ў браўзеры і адпраўляюцца як image-часткі кантэнту ў мадэль з падтрымкай vision, а тэкставыя файлы (TXT/MD/CSV/JSON/LOG) уключаюцца ў промпт як блокі кода.

![Старонка Playground](repo-assets/playground.png)

### Analytics

Аб’ём запытаў, працэнт поспеху, токены на ўваходзе і выхадзе, сярэдняя затрымка і разбіўка па правайдэрах за перыяды 24 г / 7 дзён / 30 дзён / 90 дзён.

![Старонка Analytics](repo-assets/analytics.png)

## Як гэта працуе

![Адзін запыт на ўваходзе — найлепшая бясплатная мадэль на выхадзе: ланцужок fallback з жывымі ацэнкамі, перыядамі астуджэння і ўлікам квот](repo-assets/router-flow.png)

Адзін запыт на ўваходзе — найлепшая бясплатная мадэль на выхадзе: маршрутызатар выбірае мадэль з найвышэйшым прыярытэтам, у якой ёсць спраўны ключ і не перавышаны ніводзін ліміт, расшыфроўвае ключ у памяці і выклікае правайдэра — а пры 429/5xx астуджае гэты ключ і паўтарае запыт на наступнай мадэлі ў вашым ланцужку. Агляд кампанентаў, унутраная будова маршрутызацыі і эксплуатацыйныя падрабязнасці — у **[docs/en/architecture/00-high-level-index.md](docs/en/architecture/00-high-level-index.md)**. [@rome-xi](https://github.com/rome-xi) выправіў [астуджэнне паміж мадэлямі](https://github.com/thefarhaan/felixisapi/pull/2310) пасля [паведамлення @gladorya](https://github.com/thefarhaan/felixisapi/issues/2309).

## FAQ

**Ці патрэбен пароль?** Для дэсктопнай праграмы — не: дашборд уваходзіць сам праз схаваны лакальны акаўнт, таму нічога наладжваць і нічога забываць не трэба. Адкрыйце яго праз значок у трэі → **Open Dashboard** або ў любым браўзеры на тым жа кампутары (напрыклад, http://127.0.0.1:31415); абодва спосабы ўваходзяць самі. Іншая прылада, якая звяртаецца да праграмы праз доступ з лакальнай сеткі, усё роўна бачыць форму ўваходу. У серверных усталёўках (Docker, адна каманда, `npm run dev`) ёсць акаўнт з email і паролем.

**Я забыў пароль на серверной усталёўцы.** Націсніце **Forgot password?** на старонцы ўваходу. Спасылку няма куды адпраўляць — email не выкарыстоўваецца, таму аднаразовы код выводзіцца ў лог сервера: прачытайце яго праз `docker compose logs -f felixisapi` (або ў тэрмінале, дзе запушчаны сервер, або ў лог-файле дэсктопнай праграмы) і ўвядзіце ў форме скіду. Код дзейнічае 15 хвілін.

**Дзе логі?** У логу кантэйнера для Docker, у тэрмінале пры запуску з зыходнікаў і ў `<data dir>/logs/freeapi.log` для дэсктопнай праграмы — яны даступныя праз пункт меню ў трэі **Open Logs Folder**.

**Як выдаліць праграму?** Выдаліце праграму (Trash у macOS, *Settings → Apps* у Windows, `docker compose down -v` для Docker), потым выдаліце каталог з данымі: `%APPDATA%\FelixisAPI\`, `~/Library/Application Support/FelixisAPI/` або `~/.config/FelixisAPI/`. Выдаленне праграмы ніколі не чапае гэту тэчку само.

Падрабязнейшыя адказы для кожнага спосабу ўсталёўкі: **[docs/en/install/01-install.md#faq-passwords-logs-uninstall](docs/en/install/01-install.md#faq-passwords-logs-uninstall)**.

## Абмежаванні

У аб’яднання бясплатных тарыфаў ёсць рэальныя кампрамісы: няма фронтырных мадэлей, затрымка зменлівая, SLA няма — а эфектыўны інтэлект эндпоінта падае ў другой палове дня, калі найлепшыя мадэлі вычэрпваюць свае дзённыя ліміты, і аднаўляецца пасля іх скіду. Большасць дзённых лічыльнікаў выкарыстоўваюць слізгальныя 24 гадзіны, Google скідае ліміты апоўначы па ціхаакіянскім часе, а мадэль, адключаная праз відавочную памылку дзённай квоты, вяртаецца ў наступную поўнач UTC або калі скончыцца Retry-After правайдэра. Прачытайце сумленны спіс у **[docs/en/architecture/00-high-level-index.md#limitations](docs/en/architecture/00-high-level-index.md#limitations)**, перш чым будаваць на гэтым што-небудзь сур’ёзнае.

## Уклад у праект

Кантрыбутарам мы вельмі рады! Глядзіце [CONTRIBUTING.md](CONTRIBUTING.md): там працэс распрацоўкі, патрабаванні да PR і палітыка адносна ўкладаў з дапамогай AI/LLM (коратка: вітаюцца, патрабаванні да якасці такія ж, як да любога іншага PR). Добрыя першыя PR:

- **Дадаць правайдэра** — скапіруйце `server/src/providers/openai-compat.ts` як шаблон, падключыце яго ў `server/src/providers/index.ts`, запоўніце яго мадэлі ў новай міграцыі ў `server/src/db/migrations/`, дадайце тэст у `server/src/__tests__/providers/`.
- **Дадаць эндпоінт** — іншыя OpenAI-сумяшчальныя інтэрфейсы (напрыклад, `/v1/realtime`). Базавы клас правайдэра можа атрымаць новыя метады; адаптары заяўляюць, якія з іх яны падтрымліваюць.
- **Палепшыць маршрутызатар** — маршрутызацыя з улікам кошту (кампрамісы «найтаннейшы з надзейных і хуткіх»), лепшы прыярытэт з улікам затрымкі, рэгіянальнае замацаванне.
- **Дапрацаваць дашборд** — графікі на старонцы Analytics, зручнасць ратацыі ключоў, пакетны імпарт ключоў з `.env`.
- **Дакументацыя** — больш прыкладаў, фрагменты для бібліятэк на Go/Rust і г. д., рэцэпт разгортвання для Docker або Fly.

`npm install && npm run dev` падымае сервер на :3001 і дашборд на :5173, абодва з HMR. Для паўтаральнай наладкі скарыстайцеся `./scripts/dev-bootstrap.sh` у Bash або `.\scripts\dev-bootstrap.ps1` у PowerShell; кожны з іх захоўвае існуючы `.env`. PR павінен уключаць тэст, не ламаць існуючы набор тэстаў (`npm test`) і адпавядаць стандартным наладам tsconfig, якія ўжо ёсць у рэпазіторыі. Працэс міграцый базы даных і поўны працэс кантрыбутара апісаны ў [CONTRIBUTING.md](./CONTRIBUTING.md).

### Кантрыбутары

[@jcole666](https://github.com/jcole666) унёс [праверку ключоў Brave Search](https://github.com/thefarhaan/felixisapi/pull/2331) пасля таго, як [@gladorya праверыў чатыры тарыфныя планы Brave](https://github.com/thefarhaan/felixisapi/issues/2324).


## Адмова ад адказнасці

**Гэты праект прызначаны для асабістых эксперыментаў і навучання, а не для прадакшна.** Бясплатныя тарыфы існуюць для таго, каб распрацоўшчыкі маглі рабіць на іх прататыпы; яны не з’яўляюцца стабільнай, падтрымліваемай асновай для інферэнсу, і ставіцца да іх як да такой не варта. Калі вы будуеце што-небудзь сур’ёзнае на аснове FelixisAPI, перад выпускам перайдзіце на платны API. Вашы адносіны з кожным апстрым-правайдэрам рэгулююцца ўмовамі, якія вы прынялі пры стварэнні акаўнта, — гэтыя ўмовы дзейнічаюць і тады, калі трафік праксіруецца праз гэты праект, і вы самі адказваеце за іх выкананне.

Тое, як ToS кожнага правайдэра ставіцца да асабістага проксі для аднаго карыстальніка — аналіз па правайдэрах, праведзены ў маі 2026 г., — знаходзіцца ў [docs/en/architecture/00-high-level-index.md#terms-of-service-review](docs/en/architecture/00-high-level-index.md#terms-of-service-review).

## Ліцэнзія

[FelixisAPI Use-Only License](./LICENSE) — Authored by [Farhaan](http://github.com/thefarhaan/)
