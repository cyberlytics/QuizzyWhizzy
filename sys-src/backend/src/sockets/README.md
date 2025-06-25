# WebSockets
realisiert mit Socket.IO

## Kommunikation: Client zu Server

### join
Tritt einem Spiel bei. Erforderlich: sessionId, playerId, playerName

### startGame
Startet das Spiel. Erforderlich: sessionId

### answer
Spieler schickt seine Antwort auf die Frage an den Server. Erforderlich: sessionId, playerId, answer

### nextQuestion
Host fordert neue Frage an. Erforderlich: sessionId

### endGame
Die letzte Frage wurde von allen beantwortet. Der Host beendet die Runde und die Ergebnisse werden angezeigt. Erforderlich: sessionId

### deleteGame
Die Lobby wird vom Host entfernt. Erforderlich: sessionId

## Kommunikation: Server zu Client

### updatePlayerList
Eine Liste mit allen Spielern in der Sitzung. Gesendet wird: players (Liste)

### question
Eine Frage.

### results
Die Endergebnisse.

### endedSession
Sitzung, nachdem sie als beendet deklariert wurde.