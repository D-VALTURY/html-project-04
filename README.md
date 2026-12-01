# Командний проєкт html-project-04

Адаптивний односторінковий сайт для бренду індивідуального пошиття одягу. Командний проєкт з HTML/CSS на курсі GoIT FullStack.

🔗 **Жива сторінка:** https://d-valtury.github.io/html-project-04/

## Технології

- HTML5 (семантична розмітка)
- CSS3 (mobile first, брейкпоінти 375 / 768 / 1440 px)
- SVG-спрайт, ретіна-зображення (`srcset` 1x/2x)

## Запуск локально

```bash
git clone git@github.com:D-VALTURY/html-project-04.git
npm install
npm run dev
```

## Як працюємо

1. Одна задача — одна гілка, від свіжого `main`:
   ```bash
   git checkout main
   git pull
   git checkout -b назва-секції
   ```
2. Кожна секція пишеться у своєму partial і своєму CSS-файлі. Чужі файли не чіпаємо.
3. Кольори й шрифти беремо тільки зі змінних.
4. Напряму в `main` не пушимо: тільки через Pull Request.
5. Після злиття:
   ```bash
   git checkout main
   git pull
   git branch -d назва-гілки
   ```
