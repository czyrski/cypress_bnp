# Zadanie: formularz kontaktowy

## Cel

Napisz test Cypress, który wypełni formularz kontaktowy w aplikacji Igorlab
i sprawdzi, czy pojawił się komunikat potwierdzający jego poprawne wypełnienie.

## Kroki

1. Uruchom aplikację i otwórz ćwiczenie **Formularz kontaktowy** pod adresem
   `http://localhost:3000/forms`.
2. Utwórz nowy plik testowy TypeScript w katalogu `cypress/e2e`.
3. W teście otwórz stronę formularza.
4. Wypełnij formularz:
   - imię: **Anna**,
   - adres e-mail: **anna@example.com**,
   - temat: **Mam pytanie**,
   - wiadomość: **Mam pytanie dotyczące szkolenia.**
5. Zaznacz potwierdzenie, że jest to formularz ćwiczeniowy.
6. Kliknij przycisk **Wyślij wiadomość**.
7. Sprawdź, czy widoczny jest komunikat zawierający tekst **Gotowe, Anna!**.
8. Uruchom test w Cypress i sprawdź jego wynik.

## Dla chętnych: pusty formularz

Dodaj osobny przypadek testowy, który sprawdzi, co stanie się po próbie
wysłania pustego formularza:

1. Otwórz stronę formularza i pozostaw wszystkie pola puste.
2. Kliknij przycisk **Wyślij wiadomość** bez zaznaczania potwierdzenia.
3. Sprawdź, czy widoczne są komunikaty:
   - **Podaj swoje imię.**
   - **Podaj poprawny adres e-mail.**
   - **Wybierz temat wiadomości.**
   - **Wpisz treść wiadomości.**
   - **Zaznacz zgodę, aby wysłać formularz.**
4. Sprawdź, czy komunikat potwierdzający poprawne wypełnienie formularza
   nie pojawił się.
5. Uruchom oba testy i sprawdź ich wyniki.

Do wykonania tego scenariusza wystarczą metody z poniższej listy.

## Potrzebne metody Cypress

- `cy.visit()` — otwarcie strony.
- `cy.get()` — znalezienie elementu.
- `.type()` — wpisanie tekstu.
- `.select()` — wybór opcji z listy.
- `.check()` — zaznaczenie pola wyboru.
- `.click()` — kliknięcie przycisku.
- `.should()` — sprawdzenie oczekiwanego rezultatu.

Wskazówka: elementy formularza mają atrybuty `data-cy`. Możesz je znaleźć
w narzędziach deweloperskich przeglądarki.

Formularz jest ćwiczeniowy — żadna wiadomość nie zostanie wysłana.
