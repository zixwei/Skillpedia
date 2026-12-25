# Публикация на GitHub (новый публичный проект)

Пакет полностью подготовлен к публикации: секрет-скан чистый, фронтматтер валиден, все ссылки разрешаются, скрипты протестированы.

## Предпубликационный чек-лист (выполнено)

- [x] `name` во фронтматтере = имя папки (`google-content-quality`).
- [x] `description` ≤ 1024 символов (668), в кавычках, с триггерами «Использовать когда».
- [x] Все 24 относительные ссылки в SKILL.md и кросс-ссылки в references разрешаются.
- [x] Нет посторонних артефактов (CJK-символы и т.п.) — проверено regex-сканом.
- [x] Скрипты работают на Python 3 (stdlib), протестированы на `examples/sample-page.html`.
- [x] Скан на секреты/персональные данные: токенов, email, ID документов, локальных путей нет.
- [x] LICENSE: MIT на код/доки скилла + оговорка о © Google на гайдлайны.
- [x] Дисклеймер о неаффилированности с Google — в SKILL.md и README.

## Команды публикации (аккаунт aleksandr-alhoff, gh CLI)

```bash
export PATH="/opt/homebrew/bin:$PATH"
cd "<путь>/google-content-quality"

# 1. Инициализация и коммит (если ещё не сделано)
git init -b main
git add -A
git commit -m "feat: google-content-quality skill v1.0.0 — audit & improve content per Google SQEG (2026-12-10)"

# 2. Создать ПУБЛИЧНЫЙ репозиторий и запушить
gh repo create google-content-quality --public \
  --description "Agent skill: audit & improve website content per Google Search Quality Evaluator Guidelines (Dec 2026). PQ/NM ratings, E-E-A-T, YMYL, spam detection, improvement playbook." \
  --source . --remote origin --push

# 3. Проверить
gh repo view aleksandr-alhoff/google-content-quality --json name,visibility,description
```

## После публикации

- Темы (topics): `agent-skill`, `seo`, `content-quality`, `google`, `eeat`, `ymyl`, `search-quality-evaluator-guidelines`, `copilot-skill`, `claude-skill`.
  ```bash
  gh repo edit aleksandr-alhoff/google-content-quality --add-topic agent-skill,seo,content-quality,eeat,ymyl,search-quality-evaluator-guidelines
  ```
- Релиз v1.0.0: `gh release create v1.0.0 --title "v1.0.0 — initial public release" --notes-file CHANGELOG.md`
- Проверить, что README корректно рендерится, а clone-URL в README совпадает с реальным.

## Правовая заметка

Гайдлайны — © Google. Скилл содержит пересказ критериев и примеров с атрибуцией разделов/страниц, не воспроизводит документ дословно и не заявляет об аффилированности. При претензиях правообладателя — заменить пересказы на более краткие формулировки/ссылки на оригинал.