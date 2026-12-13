# Szkolenie Cypress

Repozytorium zawiera aplikację, na której będziemy ćwiczyć automatyzację
testów end-to-end (E2E) w Cypress. Aplikacja jest napisana w JavaScript,
z wykorzystaniem React i Next.js. Nie musisz znać tych technologii, aby ją
uruchomić i rozpocząć ćwiczenia.

Poniższa instrukcja prowadzi przez uruchomienie aplikacji na własnym komputerze.
Polecenia npm i Git można wykonać w terminalu systemu Windows lub Linux.

## 1. Przygotuj narzędzia

Potrzebujesz:

- **Node.js i npm** — Node.js pozwala uruchomić projekt, a npm instaluje
  potrzebne biblioteki. npm jest instalowany razem z Node.js.
- **Git** — pozwala pobrać repozytorium. Jeśli nie korzystasz z Gita,
  możesz pobrać projekt jako plik ZIP.
- **Przeglądarki internetowej**, np. Chrome.
- Opcjonalnie edytora kodu, np. [Visual Studio Code](https://code.visualstudio.com/).

Pobierz instalator Node.js ze [strony Node.js](https://nodejs.org/en/download)
oraz, jeśli korzystasz z Gita, instalator ze [strony Git](https://git-scm.com/downloads).
Jeśli instalujesz narzędzia teraz, po instalacji otwórz nowy terminal.

Projekt jest przygotowany również do pracy z **Node.js 18.19.1 i npm 9.2.0**.
Na potrzeby ćwiczeń używamy Cypress 14.5.4, który obsługuje tę wersję Node.js.

> **Bezpieczeństwo:** Node.js 18 nie otrzymuje już standardowych poprawek
> bezpieczeństwa, a używane wersje Next.js i zależności Cypress 14 mają znane
> podatności. Korzystaj z tej konfiguracji wyłącznie w zaufanym środowisku
> szkoleniowym i nie udostępniaj aplikacji publicznie. `npm audit` będzie
> zgłaszać podatności; po instalacji Cypress ich liczba może wzrosnąć.

Otwórz **PowerShell** w systemie Windows albo terminal w systemie Linux.
Możesz również skorzystać z terminala w Visual Studio Code. Sprawdź, czy
narzędzia są dostępne:

```powershell
node --version
npm --version
git --version
```

Każde polecenie powinno wyświetlić numer wersji. Ostatnie polecenie jest
potrzebne tylko wtedy, gdy zamierzasz pobrać projekt za pomocą Gita.
Jeśli system nie rozpoznaje polecenia, upewnij się, że narzędzie jest
zainstalowane, i ponownie otwórz terminal.

## 2. Pobierz projekt

Wybierz jedną z poniższych metod.

### Metoda A: Git

W terminalu przejdź do katalogu, w którym chcesz umieścić projekt, a następnie
wykonaj:

```powershell
git clone https://github.com/czyrski/cypress_bnp.git
cd cypress_bnp
```

Pierwsze polecenie pobiera repozytorium do katalogu `cypress_bnp`. Drugie
przenosi terminal do tego katalogu.

### Metoda B: plik ZIP

Otwórz [repozytorium na GitHubie](https://github.com/czyrski/cypress_bnp),
wybierz **Code → Download ZIP**, a następnie rozpakuj pobrany plik.
Otwórz rozpakowany katalog projektu w Visual Studio Code i wybierz
**Terminal → New Terminal**.

W obu przypadkach dalsze polecenia wykonuj w głównym katalogu projektu,
czyli tam, gdzie znajduje się plik `package.json`.

## 3. Zainstaluj zależności projektu

W terminalu uruchom:

```powershell
npm ci
```

Polecenie instaluje biblioteki aplikacji zapisane w `package-lock.json`.
Potrzebne jest połączenie z internetem. Pobrane pakiety zostaną umieszczone
w katalogu `node_modules`. Jeśli ten katalog już istnieje, `npm ci` usunie go
i utworzy ponownie.

Instalację wykonujesz po pobraniu projektu; możesz ją powtórzyć, gdy trzeba
odtworzyć zależności. Cypress zainstalujemy osobno podczas ćwiczeń.

## 4. Uruchom aplikację

W tym samym katalogu uruchom:

```powershell
npm run dev
```

Polecenie uruchamia lokalny serwer aplikacji. Gdy terminal wyświetli informację,
że serwer jest gotowy, otwórz w przeglądarce adres podany w terminalu.
Zwykle będzie to [http://localhost:3000](http://localhost:3000).
`localhost` oznacza Twój własny komputer.

W aplikacji znajdziesz pięć obszarów ćwiczeń: kliknięcie przycisku, formularz
z walidacją, listę zadań, elementy wyboru oraz komunikat pojawiający się z opóźnieniem. Dane
istnieją tylko w pamięci strony — po odświeżeniu zostaną wyczyszczone.
Aplikacja nie wysyła danych do API ani nie zapisuje ich na serwerze.
Elementy ćwiczeń mają atrybuty `data-cy`, których możesz używać jako
stabilnych selektorów w testach.

Adresy podstron to odpowiednio `/click`, `/forms`, `/tasks`, `/controls` i `/waiting`.

Pozostaw terminal otwarty podczas korzystania z aplikacji. Aby ją zatrzymać,
kliknij terminal i naciśnij **Ctrl+C**. Przy kolejnym uruchomieniu projektu
wystarczy przejść do jego katalogu i ponownie wykonać `npm run dev`.

## 5. Zainstaluj i uruchom Cypress podczas ćwiczeń

Po zainstalowaniu zależności i uruchomieniu aplikacji otwórz **drugi terminal**
w katalogu projektu. Najpierw zainstaluj Cypress:

```powershell
npm install --save-dev --save-exact cypress@14.5.4
```

Opcja `--save-dev` zapisuje Cypress jako narzędzie potrzebne podczas
tworzenia i testowania projektu. Opcja `--save-exact` zapisuje dokładną wersję,
żeby wszyscy uczestnicy używali tej samej. Polecenie zmieni lokalne pliki
`package.json` i `package-lock.json`; to oczekiwany efekt instalacji. Wymaga
połączenia z internetem i może potrwać kilka minut.

Następnie uruchom Cypress:

```powershell
npx cypress open
```

`npx` uruchamia narzędzie Cypress zainstalowane w projekcie. Przy pierwszym
uruchomieniu kreator poprowadzi Cię przez konfigurację testów E2E i może
utworzyć pliki konfiguracyjne oraz katalogi testowe. Będziemy przechodzić
przez ten proces wspólnie podczas szkolenia.

## Najczęstsze problemy

- **`node`, `npm` lub `git` nie jest rozpoznawany:** sprawdź instalację
  odpowiedniego narzędzia i otwórz nowy terminal.
- **PowerShell blokuje uruchomienie `npm.ps1`:** w tych samych poleceniach
  możesz użyć `npm.cmd` zamiast `npm`, np. `npm.cmd ci` i
  `npm.cmd run dev`. Analogicznie można użyć `npx.cmd cypress open`.
- **`npm ci` nie może znaleźć `package-lock.json`:** upewnij się, że terminal
  jest otwarty w głównym katalogu projektu.
- **Instalacja kończy się błędem:** sprawdź połączenie z internetem oraz
  treść błędu w terminalu. W razie potrzeby pokaż ją prowadzącemu.
- **Strona się nie otwiera:** sprawdź, czy `npm run dev` nadal działa,
  a następnie użyj adresu wyświetlonego w terminalu. Jeśli port 3000 jest
  zajęty, serwer może wskazać inny port.
