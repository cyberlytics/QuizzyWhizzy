# QuizzyWhizzy - Setup

## Voraussetzungen
QuizzyWhizzy nutzt Docker Container. Bitte stellen Sie sicher, dass `Docker` auf Ihrem Rechner installiert ist.
Ferner muss `Git` auf dem Rechner installiert sein, damit Sie das Repository klonen können.
Die für QuizzyWhizzy benötigten Komponenten werden innerhalb der Docker Container installiert.

## Klonen des Repositories

Um QuizzyWhizzy bauen und ausführen zu können, muss zuerst das Repository geklont werden.
Öffnen Sie die `Git Bash` und wechseln Sie zu dem Ordner, in welchem Sie das Projekt klonen wollen:
```
cd [Verzeichnis]
```
Daraufhin kann das Repository geklont werden. Es wird im Ordner `quizzywhizzy` gespeichert.
Sie klonen das Repository mit:
```
git clone https://git.oth-aw.de/62e5/quizzywhizzy.git
```

## Datenbankzugriff, .env Datei
QuizzyWhizzy basiert auf einer `MongoDB` NoSQL-Datenbank, in welcher die Fragen und Sitzungen gespeichert werden.
Um das Projekt nutzen zu können, ist somit das Aufsetzen einer MongoDB notwendig.
In dieser müssen die Quizfragen gespeichert werden, sodass diese im laufenden Spiel abgerufen werden können.

Der `Connection String` der MongoDB muss in einer Datei eingetragen werden.
Die Datei wird im Verzeichnis `sys-src` gespeichert und muss den Namen `.env` tragen.
Eingetragen wird der String mit folgender Syntax:
```
DATABASE_CONNECTION_STRING=[Hier einfügen]
```
Ist dieser String nicht korrekt, kann kein Datenbankzugriff stattfinden.

## Build-Umgebung mit docker-compose

Um die Docker Container zu starten, öffnen Sie ein Terminal im `sys-src` Verzeichnis des Repositories.
Aus dem `quizzywhizzy` Ordner wechseln Sie wie folgt in das `sys-src` Verzeichnis:
```
cd sys-src
```
Um die Docker Container zu orchestrieren, müssen Sie folgende Befehle im `sys-src` Verzeichnis ausführen:

<details>
  <summary>Container bauen und starten</summary>

```bash
docker-compose up --build
```
</details>

<details>
  <summary>Container starten</summary>

```bash
docker-compose up
```
</details>

<details>
  <summary>Container im Hintergrund starten</summary>

```bash
docker-compose up -d
```
</details>

<details>
  <summary>Container stoppen</summary>

```bash
docker-compose down
# oder mit CTRL-C im Vordergrund
```
</details>

Wenn Sie QuizzyWhizzy zum ersten Mal starten, müssen Sie die Container bauen.
Verwenden Sie dann bitte den ersten Befehl (unter `Container bauen und starten`).

## Start der Server
Wenn Sie die Container gestartet haben, werden die Server von Frontend und Backend gestartet.
Dies kann etwas Zeit in Anspruch nehmen. In der Regel startet das Backend schneller als das Frontend.
Achten Sie auf folgende Meldungen:
```
backend-1  | Server is running on port 5000
```
```
frontend-1  | You can now view frontend in the browser.
```
Wenn beide Meldungen sichtbar sind, bedeutet dies, dass sowohl Frontend- als auch Backend-Server gestartet sind.

Sie können dann die QuizzyWhizzy-Webseite aufrufen:
`[IP-Adresse]:3000`. Möchten Sie die Webseite auf demselben Rechner aufrufen, auf dem die Docker-Container laufen,
so können Sie mit `localhost:3000` auf die Seite zugreifen.
Der Backend-Server auf dem Port `5000` ist nicht im Browser aufrufbar, dieser nimmt lediglich `POST` Anfragen entgegen.

## Verwendung von QuizzyWhizzy
Sie können nun auf der QuizzyWhizzy-Webseite eine neue Sitzung erstellen sowie einer bestehenden beitreten.
Der Ersteller einer Sitzung, auch `Host` genannt, ist befugt, das Spiel zu starten sowie neue Fragen anzufordern.