# SBOM a Cyber Resilience Act – lista kontrolna / SBOM and the CRA – checklist

[English](#english)

> **Materiał edukacyjny, nie porada prawna.** Lista pomaga przygotować SBOM i dowody, które wspierają spełnienie wymagań rozporządzenia (UE) 2024/2847 (CRA). Nie przesądza, czy produkt podlega CRA, ani nie potwierdza spełnienia wymagań. Odwołania są orientacyjne, sprawdzone z tekstem w EUR-Lex 1.12.2026. Praktyki pochodzą z poradnika ENISA, który sam zastrzega, że nie jest wykładnią CRA i ma charakter niewiążący.

Źródło praktyk: ENISA, *Technical Advisory for Software Bill of Materials* (październik 2026), CC BY 4.0. Tabele 1, 3, 6 i 7 tego poradnika zostały tu zaadaptowane: skrócone, przetłumaczone, uzupełnione o odwołania do CRA i pola CycloneDX. Zob. [NOTICE.md](../../NOTICE.md).

## 1. Zanim zaczniesz

- [ ] **Czy produkt podlega CRA?** Decyduje człowiek, nie asystent. Jeśli nie wiadomo, traktuj jak „może podlegać” i zapisz to.
- [ ] **Terminy:** obowiązki zgłaszania (art. 14) stosuje się od 11.09.2026; pozostałe wymagania, w tym SBOM, od 11.12.2027 (art. 71 ust. 2).
- [ ] **Format i elementy SBOM** może doprecyzować Komisja w akcie wykonawczym (art. 13 ust. 24). Do 1.12.2026 takiego aktu nie przyjęto. Do tego czasu stosuj powszechne formaty i pola z sekcji 3; po przyjęciu aktu sprawdź listę ponownie.

## 2. Wymagania CRA a praktyka i dowody

| Wymaganie CRA | Praktyka (ENISA) | Dowód | Narzędzie (przykład) |
|---|---|---|---|
| **Zał. I cz. II pkt 1:** SBOM w powszechnie używanym, odczytywalnym maszynowo formacie, obejmujący co najmniej zależności najwyższego poziomu | CycloneDX 1.7 lub SPDX 3.0.1 (2.1.2); SBOM typu *build* generowany w CI (2.1.3, 4.1) | SBOM dla każdego wydania, wynik walidacji schematu | Syft, cdxgen, CycloneDX CLI, SPDX tools |
| ten sam punkt: identyfikowanie i dokumentowanie podatności i komponentów | wymagane pola z sekcji 3; walidacja identyfikatorów (2.2.2) | raport pól (np. `sbomqs compliance --bsi-v2`) | sbomqs, sbom-scorecard |
| **Zał. I cz. II pkt 2:** usuwanie podatności bez zbędnej zwłoki | skan SBOM, terminy usuwania zależne od istotności i podatności na wykorzystanie (4.1.2); VEX dla priorytetyzacji (3.2) | wyniki skanów, decyzje i terminy, dokumenty VEX | Grype, Trivy, OSV-Scanner, Dependency-Track |
| **Zał. I cz. II pkt 3:** regularne testy i przeglądy bezpieczeństwa | automatyczne generowanie przy każdym wydaniu i aktualizacja SBOM (2.2.2) | historia SBOM i wyników | pipeline CI |
| **Zał. I cz. II pkt 6:** ułatwianie wymiany informacji o podatnościach, także w komponentach stron trzecich, z adresem kontaktowym | SBOM jako źródło informacji o komponentach; pole `security.txt` twórcy komponentu (2.1.1) | adres kontaktowy, polityka CVD (pkt 5) | `SECURITY.md`, prywatne zgłaszanie podatności |
| **Zał. VII pkt 2 lit. b) i pkt 8:** SBOM w dokumentacji technicznej; udostępnienie organowi nadzoru rynku na uzasadniony wniosek | przechowywanie w repozytorium odpornym na manipulacje (4.2); powiązanie z artefaktem (3.2) | SBOM + skrót artefaktu + podpis/atestacja dla każdego wydania | `sha256sum`, Sigstore/cosign, `gh attestation` |
| **Art. 13 ust. 13:** przechowywanie dokumentacji technicznej co najmniej 10 lat lub przez okres wsparcia, jeśli dłuższy | polityka retencji SBOM i dowodów dla każdego wydania (3.2, 4.2) | zapisana polityka retencji, kopie zapasowe | repozytorium artefaktów, kopie zapasowe |
| **Art. 13 ust. 25:** po decyzji ADCO o ocenie zależności na poziomie UE organy nadzoru mogą żądać SBOM | gotowość do szybkiego przekazania SBOM dla konkretnych wydań | indeks wydań → SBOM → skrót | jw. |
| **Motyw 77; zał. II pkt 9:** brak obowiązku publikacji SBOM; jeśli producent udostępnia go użytkownikom, wskazuje gdzie | kontrolowane udostępnianie i kontrola dostępu (3.1, ujawnianie informacji) | decyzja, komu i gdzie udostępniasz SBOM | kontrola dostępu do repozytorium |

## 3. Wymagane pola SBOM

Zestawienie pól BSI TR-03183-2 i CISA 2026 Minimum Elements, za ENISA (tabela 1). Kolumna CycloneDX wskazuje typowe miejsce w formacie CycloneDX 1.x; sprawdź ją w specyfikacji dla swojej wersji.

| Pole | BSI TR-03183-2 | CISA 2026 | CycloneDX (typowo) |
|---|---|---|---|
| Twórca SBOM | e-mail lub URL twórcy | SBOM Author | `metadata.authors`, `metadata.manufacturer` |
| Znacznik czasu (UTC) | wymagane | SBOM Timestamp | `metadata.timestamp` |
| URI SBOM | wymagane | — | `serialNumber` / adres publikacji |
| Narzędzie i jego wersja | — | SBOM Tool Name, Version | `metadata.tools` |
| Kontekst wygenerowania (przed / w trakcie / po budowaniu) | — | SBOM Generation Context | `metadata.lifecycles` |
| Podpis autora SBOM | — | SBOM Author Signature | podpis lub atestacja poza plikiem |
| Twórca komponentu | e-mail lub URL | Component Producer | `components[].supplier`, `.authors` |
| Nazwa komponentu | wymagane (lub nazwa pliku) | Component Name | `components[].name` |
| Wersja komponentu | wymagane | Component Version | `components[].version` |
| Identyfikatory (purl, CPE) | inne unikalne identyfikatory | Component Identifiers | `components[].purl`, `.cpe` |
| Skrót komponentu (i algorytm) | skrót komponentu do wdrożenia | Component Hash Value, Algorithm | `components[].hashes` |
| Licencja | licencje dystrybucyjne i pierwotne | Component License | `components[].licenses` |
| Zależności | bezpośrednie i zawarte komponenty | Component Dependency Relationship | `dependencies[]` |
| URI kodu źródłowego, URI postaci do wdrożenia | wymagane | — | `externalReferences` (`vcs`, `distribution`) |
| Właściwości: wykonywalny / archiwum / ustrukturyzowany | wymagane | — | `components[].properties` |
| `security.txt` twórcy komponentu | opcjonalne | — | `externalReferences` |

## 4. Poziomy dojrzałości

**Minimum (punkt wyjścia):**
- [ ] SBOM typu *build* dla każdego wydania, w CycloneDX lub SPDX, generowany w CI, nie ręcznie
- [ ] co najmniej zależności najwyższego poziomu; zależności przechodnie, gdy narzędzie je rozwiązuje
- [ ] walidacja schematu blokuje wydanie przy błędzie
- [ ] skrót artefaktu zapisany razem z SBOM
- [ ] SBOM i dowody przechowywane dla każdego wydania; polityka retencji zapisana
- [ ] „known unknowns” (komponenty nieznane, bez identyfikatora, binaria nie do przeanalizowania) zapisane jawnie

**Zalecane:**
- [ ] kontrola wymaganych pól z sekcji 3 (np. `sbomqs compliance --bsi-v2`) z zapisanymi lukami
- [ ] podpis lub atestacja SBOM powiązana ze skrótem artefaktu
- [ ] skan podatności SBOM z progami i terminami usuwania
- [ ] porównanie z poprzednim wydaniem: każdy dodany, usunięty lub zmieniony komponent wyjaśniony
- [ ] decyzja, komu udostępniasz SBOM, i kontrola dostępu

**Zaawansowane:**
- [ ] VEX dla podatności, które nie dotyczą produktu, z uzasadnieniem
- [ ] proweniencja budowania (np. SLSA) łącząca źródło, proces budowania, SBOM i artefakt
- [ ] ciągły monitoring nowych podatności dla wydanych wersji przez cały okres wsparcia
- [ ] SBOM typu *analysed* dla komponentów binarnych od dostawców

## 5. Zabezpieczenie samego procesu SBOM

Za ENISA (tabele 5 i 7), w skrócie: kontrola dostępu i MFA dla repozytoriów, CI, usług podpisu i magazynu SBOM; ochrona workflow przez przegląd i ochronę gałęzi; weryfikacja integralności i pochodzenia narzędzi do SBOM; pobieranie zależności tylko z zaufanych rejestrów; klucze w sejfie; magazyn odporny na manipulacje z historią wersji; dzienniki zdarzeń i alerty przy nieudanej walidacji lub podpisie; kopie zapasowe SBOM, materiału podpisu i dzienników. Model zagrożeń: [threat-model-template.md](../agent-threat-model/threat-model-template.md#5a-sbom-and-build-pipeline-threats).

Przykład wdrożenia w CI: [`examples/sbom/`](../../examples/sbom/README.md).

## English

**Educational material, not legal advice.** This checklist helps prepare SBOMs and evidence that support meeting the requirements of Regulation (EU) 2024/2847 (CRA). It does not decide whether a product is in scope and does not confirm that requirements are met. References are indicative, checked against EUR-Lex on 1 December 2026. Practices come from ENISA's *Technical Advisory for Software Bill of Materials* (October 2026, CC BY 4.0; Tables 1, 3, 6 and 7 adapted: shortened, translated, and extended with CRA references and CycloneDX fields), which itself is non-binding and not a legal interpretation of the CRA.

Key CRA anchors: Annex I Part II point 1 (SBOM in a commonly used, machine-readable format covering at least top-level dependencies); points 2, 3 and 6 (remediation without delay, regular testing, information sharing with a contact address); Annex VII points 2(b) and 8 (SBOM in technical documentation; to market surveillance authorities on reasoned request); Art. 13(13) (retention of at least 10 years or the support period, if longer); Art. 13(24) (the Commission may specify SBOM format and elements by implementing act; none adopted as of 1 December 2026); Art. 13(25) (SBOMs may be requested after an ADCO dependency assessment); recital 77 and Annex II point 9 (no obligation to publish; if made available to users, say where); dates in Art. 71(2) (Art. 14 from 11 September 2026, the rest from 11 December 2027).

Levels: **minimum**: a build SBOM per release in CycloneDX or SPDX generated in CI, at least top-level dependencies, schema validation that blocks the release, artifact digest stored with the SBOM, per-release retention with a written policy, explicit known unknowns. **Recommended**: required-field checks (BSI TR-03183-2 / CISA), signed attestation bound to the artifact digest, vulnerability scanning with thresholds and remediation timelines, release-to-release diff, a decision on who receives the SBOM. **Advanced**: VEX, build provenance (e.g. SLSA), continuous monitoring over the support period, analysed SBOMs for supplier binaries. Secure the SBOM pipeline itself (ENISA Tables 5 and 7). CI example: [`examples/sbom/`](../../examples/sbom/README.md).
