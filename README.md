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