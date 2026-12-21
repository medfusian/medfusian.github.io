# medfusian

Сайт-портфолио разработчика ИИ-агентов, SaaS-решений и систем автоматизации бизнеса.

Стек: Vite, React, TypeScript, Tailwind CSS, Framer Motion, Lucide React.

## Запуск

```bash
npm install
npm run dev        # локальная разработка
npm run build      # проверка типов и сборка в dist/
npm run preview    # предпросмотр собранной версии
```

## Где что лежит

- `src/config/contacts.ts` - контакты (Telegram, WhatsApp). Меняешь значения здесь, и они обновляются во всех кнопках и ссылках.
- `src/data/projects.ts` - кейсы для bento-сетки.
- `src/data/liveDemo.ts` - сценарии интерактивного блока.
- `src/components/live/` - интерактивные демо: ИИ-менеджер, радар лидов, мониторинг цен и маржи.
- `public/og-image.jpg` - картинка для превью ссылки в Telegram и WhatsApp.

## Деплой

Пуш в ветку `main` запускает GitHub Actions (`.github/workflows/deploy.yml`): сборка проекта и публикация на GitHub Pages.
