import io from 'socket.io-client';

const socket = io("http://localhost:5000", {
  transports: ["websocket"],  // Optional, aber hilfreich
  withCredentials: true,       // Falls du Cookies o.ä. nutzt
  
});
export default socket;