## docker-compose setup

Um die Docker Container zu orchestrieren, müsst ihr folgende Befehle im `devops` Verzeichnis ausführen, oder `-f path_to_docker-compose` mit angeben:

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


## API Schnittstellen
<details>
  <summary>Session erstellen</summary>

`POST /session/create`

*Beschreibung:*
Erstellt eine neue Session mit einem Spieler.

*Request Body:*
```
{
"name": "Spielername"
}
```

*Response:*
```
{
"sessionId": "string", // Eindeutiger Session-Code
"playerId": "string", // Eindeutige Spieler-ID
"name": "string" // Name des Spielers
}
```
</details>

<details>
  <summary>Session beitreten</summary>

`POST /session/join`

*Beschreibung:*
Tritt einer bestehenden Session bei.

*Request Body:*
```
{
"sessionId": "string", // Session-Code, der beigetreten werden soll
"name": "Spielername" // Name des Spielers
}
```

*Response:*
```
{
"sessionId": "string",
"playerId": "string",
"name": "string"
}
```