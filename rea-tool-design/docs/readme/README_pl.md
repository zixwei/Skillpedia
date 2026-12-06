<div align="center">


# REA: Reverse Engineer Anything

**Widzisz funkcję, która Ci się podoba? Dowiedz się, jak działa, aż do poziomu kodu binarnego.**

Zapytaj swojego agenta programistycznego o aplikację, grę lub stronę internetową. REA pozwala mu zajrzeć do środka,<br />
wyjaśnić, jak działa dana funkcja, pokazać dowody i stworzyć jej wersję dla Twojego projektu.

[![Gwiazdki na GitHubie](https://img.shields.io/github/stars/morluto/rea?style=flat-square&logo=github)](https://github.com/morluto/rea/stargazers)
[![Miesięczne pobrania z npm](https://img.shields.io/npm/dm/rea-agents?style=flat-square&label=npm%20downloads)](https://www.npmjs.com/package/rea-agents)
[![Licencja MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)
[![skills.sh](https://skills.sh/b/morluto/rea?style=flat-square)](https://skills.sh/morluto/rea/reverse-engineer-anything)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · **Polski** · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="https://rea.tools/pl/get-started/"><img alt="Zacznij" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a> <a href="https://discord.gg/GkcryMnJDM"><img alt="Dołącz do nas na Discordzie" src="https://img.shields.io/badge/Join%20us%20on%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" height="40"></a> <a href="https://x.com/intent/follow?screen_name=reatools"><img alt="Obserwuj REA na X" src="https://img.shields.io/badge/Follow%20us%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" height="40"></a>

<br />


<sub>REA otwiera prawdziwy program w Hopperze na prośbę agenta. Odpowiedź zawiera instrukcje, na których się opiera.</sub>

</div>

## Co robi REA

Widzisz w aplikacji funkcję, którą chcesz mieć we własnym produkcie? Poproś
swojego agenta, aby zbadał ją za pomocą REA. Może przeanalizować aplikację bez
jej kodu źródłowego, wyjaśnić działanie funkcji, pokazać dowody i stworzyć jej
wersję dla Twojego projektu.

REA łączy Twojego agenta z narzędziami do analizy natywnych plików binarnych,
aplikacji JavaScript i Electron, zestawów .NET oraz stron internetowych. Z tych
samych narzędzi możesz korzystać w terminalu. Analiza odbywa się na Twoim
komputerze, a wyniki zawierają dowody i ograniczenia stojące za każdym
wnioskiem.

## Pierwsze kroki

**[Skorzystaj z przewodnika konfiguracji na rea.tools](https://rea.tools/pl/get-started/)**.
Przeprowadzi Cię krok po kroku przez konfigurację dla Twojego komputera i
agenta, a także da Ci gotowe polecenie do wklejenia, dzięki któremu agent sam
skonfiguruje REA.

Nigdy nie korzystałeś z agenta AI? Zacznij od [przewodnika dla początkujących](https://rea.tools/pl/guides/new-to-ai-agents/). Pierwszy raz słyszysz ten termin? Przeczytaj, [czym jest inżynieria wsteczna](https://rea.tools/pl/guides/what-is-reverse-engineering/).

Gdy masz zainstalowany [Node.js](https://rea.tools/pl/get-started/#install-node),
uruchom to polecenie w zaufanym folderze poza projektem, który chcesz
analizować:

```bash
npx rea-agents setup
```

Wybierz swojego agenta, zatwierdź plan konfiguracji, a następnie uruchom agenta
ponownie. Konfigurator najpierw tworzy kopię zapasową Twojej obecnej
konfiguracji. Analiza kodu natywnego może korzystać z Hoppera, Ghidry, IDA lub
Kuna, jeśli masz któreś z nich; konfigurator może też zainstalować Hoppera po
uzyskaniu Twojej zgody. Potem wypróbuj
[swoje pierwsze badanie](https://rea.tools/pl/first-investigation/).

Aby później zaktualizować REA, uruchom ponownie `npx rea-agents@latest setup`
albo poproś agenta o aktualizację REA. Pobieraj REA wyłącznie z tego
repozytorium, ze strony [rea.tools](https://rea.tools/pl/) lub z
[pakietu npm rea-agents](https://www.npmjs.com/package/rea-agents).

Konfigurator działa z [obsługiwanymi agentami](../getting-started/installation.md#supported-agents);
inni agenci obsługujący lokalne serwery MCP mogą skorzystać z
[ręcznej rejestracji](../getting-started/installation.md#mcp-registry).
[Przewodnik instalacji](../getting-started/installation.md) opisuje też
aktualizacje i rozwiązywanie problemów.

## Przykłady zastosowań

Każdy przykład zaczyna się od jednego pytania zadanego agentowi. Przeczytaj
studium przypadku, aby zobaczyć dowody zwrócone przez REA i sposób sprawdzenia
wyniku.

### Gra z dinozaurem: zmień szybkość gry


Znajdź regułę, która przyspiesza grę, a potem odtwórz ją z suwakiem szybkości.
[Zagraj w odtworzoną grę](https://rea.tools/pl/examples/dino-lab/)

### Notion: prześledź kopiowanie od strony do schowka


Prześledź krok po kroku, jak aplikacja Notion na komputer kopiuje tekst i HTML,
z kodem na każdym etapie. [Przeczytaj studium przypadku](https://rea.tools/pl/showcase/notion/)

### Aegis: odtwórz kody logowania aplikacji na Androida


Dowiedz się, jak uwierzytelniacz Aegis tworzy sześciocyfrowe kody logowania, a
potem odtwórz te obliczenia z zegarem, który możesz przestawiać. [Przeczytaj studium przypadku](https://rea.tools/pl/showcase/aegis/)

### DX-Ball: odtwórz panoramowanie dźwięku w grze


Odtwórz, jak pozycja cegiełki decyduje o tym, z której strony słychać
uderzenie, i porównaj odtworzony kod C z oryginałem w 3 205 przypadkach.
[Przeczytaj studium przypadku](https://rea.tools/pl/showcase/dx-ball/) ·
[Repozytorium odtworzonej implementacji](https://github.com/N0zoM1z0/dx-ball)

### CTF: rozwiąż program sprawdzający flagę


Znajdź warunki w zadaniu masked squares z DownUnderCTF, zamień je na równania
i potwierdź flagę w oryginalnym programie.
[Przeczytaj studium przypadku](https://rea.tools/pl/showcase/ctf/)

### TH04: odtwórz pierścienie pocisków w grze na DOS


Dowiedz się, jak gra na PC-98 rozmieszcza pierścień pocisków i celuje nim w
gracza. [Przeczytaj studium przypadku](https://rea.tools/pl/showcase/th04/) ·
[Repozytorium odtworzonej implementacji](https://github.com/N0zoM1z0/th04)

[Zobacz wszystkie studia przypadków](https://rea.tools/pl/showcase/)

Użyłeś REA do czegoś ciekawego? Podziel się tym w
[zgłoszeniu](https://github.com/morluto/rea/issues) lub
[pull requeście](https://github.com/morluto/rea/pulls), podając cel analizy,
swoje pytanie i to, czego się dowiedziałeś.

## Jak działa REA

1. **Pytasz** swojego agenta o aplikację, grę lub stronę internetową na Twoim
   komputerze.
2. **REA zagląda do środka** w imieniu agenta, korzystając z narzędzi takich
   jak Hopper, Ghidra czy IDA, i znajduje kod stojący za funkcją.
3. **Agent czyta dowody**: kod, miejsca, w których jest używany, i to, czego
   wciąż nie wiadomo. Może zadawać REA kolejne pytania.
4. **Agent wykorzystuje zdobytą wiedzę**, aby wyjaśnić funkcję albo stworzyć i
   przetestować jej wersję dla Twojego projektu.

Agenci łączą się z REA przez MCP, a narzędzie wiersza poleceń wykonuje te same
kroki.

<a id="current-status"></a>

## Co możesz analizować

REA obsługuje natywne pliki binarne, aplikacje JavaScript i Electron, strony
internetowe, zestawy .NET, aplikacje na Androida, oprogramowanie układowe oraz
nagraną aktywność programów i ruch sieciowy. Zobacz
[obsługiwane formaty i wymagania](../reference/supported-targets.md) oraz
[przewodniki](https://rea.tools/pl/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Do dekompilacji kodu natywnego wybierz dostawcę analizy, który obsługuje format
Twojego celu i Twój system operacyjny. Zobacz
[wybór dostawcy dogłębnej analizy](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Używasz już Ghidry lub IDA? Zobacz [Ghidra lub IDA z agentem AI](https://rea.tools/pl/guides/ghidra-ida-ai-agent/).

## Co jeszcze znajdziesz

- **Narzędzie wiersza poleceń.** Uruchom tę samą analizę w terminalu, na
  przykład `npx -y rea-agents@latest analyze-javascript-application /path/to/app --json`.
  Zobacz [przewodnik CLI i Evidence](../getting-started/cli.md).
- **Środowiska ćwiczeniowe dla agentów.** Zbuduj lokalną kopię nagranej sesji
  internetowej lub aplikacji na pulpit systemu Linux, aby agent mógł ćwiczyć
  zadanie i sprawdzać wynik. Zobacz
  [Tworzenie środowiska RL](https://rea.tools/pl/guides/rl-environments/).

## Pytania

Zastanawiasz się, czy potrzebujesz Hoppera, czy Twoja aplikacja jest gdzieś
wysyłana albo co zrobić, gdy coś przestanie działać? Odpowiedzi znajdziesz w
[FAQ](https://rea.tools/pl/faq/), a pytania zawsze możesz też zadać na
[Discordzie](https://discord.gg/GkcryMnJDM).

## Dokumentacja

Zacznij od [przewodników z przykładami](https://rea.tools/pl/guides/) na
stronie internetowej. Dokładne opcje, wymagania wstępne i kontrakty wyników
opisano tutaj:

- [Instalacja i konfiguracja](../getting-started/installation.md): rejestracja agentów, konfiguracja dostawców analizy, aktualizacje i odinstalowanie.
- [Gotowość i rozwiązywanie problemów](../getting-started/installation.md#check-readiness-for-your-task): diagnostyka jednego agenta lub silnika analizy.
- [CLI i Evidence](../getting-started/cli.md): polecenia, wybór dostawcy, migawki, import/eksport i kody zakończenia.
- [Kontrakty MCP](../reference/mcp-contracts.md) i [prompty dla agentów](../getting-started/mcp-prompts.md): wyniki narzędzi, sesje i prowadzone analizy.
- [Katalog narzędzi](../reference/mcp-contracts.md#generated-catalog): generowany wykaz narzędzi, dostawców i poleceń CLI.

Zgłaszaj podatności zgodnie z [SECURITY.md](../../SECURITY.md).

## Społeczność

- **[Discord](https://discord.gg/GkcryMnJDM)**: zadawaj pytania i dziel się tym, co badasz.
- **[X (@reatools)](https://x.com/reatools)**: nowe wydania i przykłady zastosowań.
- **[Zgłoszenia na GitHubie](https://github.com/morluto/rea/issues)**: zgłoś błąd albo poproś o nową funkcję lub obsługę formatu pliku.

## Współtworzenie

Chętnie przyjmiemy Twoją pomoc w rozwoju REA! [Otwórz zgłoszenie](https://github.com/morluto/rea/issues),
aby poinformować o błędzie lub zaproponować funkcję, albo
[wyślij pull request](https://github.com/morluto/rea/pulls) z ulepszeniami kodu
lub dokumentacji. Zobacz [CONTRIBUTING.md](../../CONTRIBUTING.md), aby poznać
konfigurację środowiska programistycznego i kontrole, oraz
[przewodnik testowania](../development/testing.md), aby poznać ścieżki
weryfikacji.

Dziękujemy wszystkim, którzy używają REA, zgłaszają błędy, testują kompilacje i
przesyłają poprawki.

<a href="https://rea.tools/pl/contributors/">
</a>

<a href="https://www.star-history.com/?repos=morluto%2Frea&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=morluto/rea&amp;type=date&amp;theme=dark&amp;legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=morluto/rea&amp;type=date" />
    <img alt="Historia gwiazdek REA na GitHubie" src="https://api.star-history.com/chart?repos=morluto/rea&amp;type=date" />
  </picture>
</a>

## Zastrzeżenie

Wskazówki dotyczące odpowiedzialnego korzystania znajdziesz w
[DISCLAIMER.md](../../DISCLAIMER.md).

Stanowisko projektu wobec nielegalnego lub nieuprawnionego użycia obejmuje
wszystkie wersje REA, kanały dystrybucji i platformy; każda kopia zachowuje
mające do niej zastosowanie licencje.

REA służy zgodnym z prawem badaniom, edukacji, zapewnianiu interoperacyjności,
zachowaniu oprogramowania oraz analizie oprogramowania, które posiadasz lub
masz prawo badać.

## Licencja

MIT

Kod napisany przez twórców REA jest objęty licencją MIT. Materiały stron
trzecich zachowują własne licencje i informacje o prawach autorskich; zobacz
[Informacje o materiałach stron trzecich](../../THIRD_PARTY_NOTICES.md), gdzie
znajdziesz wykaz zależności, zachowane teksty licencji i warunki narzędzi
zewnętrznych.

**Musisz legalnie uzyskać narzędzia komercyjne i mieć prawo do ich używania**,
w tym dekompilatorów IDA Pro / Hex-Rays, Hoppera i JEB, zgodnie z mającymi
zastosowanie licencjami. REA nie udziela żadnej licencji na narzędzia, klucza
ani uprawnienia do aktywacji. Wersje próbne i demonstracyjne podlegają
warunkom dostawców, w tym ograniczeniom dotyczącym użytkowników, funkcji,
automatyzacji i udostępniania wyników. Złamane kopie, skradzione klucze,
nieuprawnione udostępnianie kluczy i obchodzenie ograniczeń licencyjnych są
niedozwolone. Te wskazówki nie zmieniają licencji MIT ani licencji stron
trzecich.
