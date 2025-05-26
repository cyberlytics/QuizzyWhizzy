import axios from "axios";

const api = process.env.REACT_APP_API_URL;


interface CreateResponse {
  sessionId: string;
  playerId: string;
  name: string;
}

interface JoinResponse {
  sessionId: string;
  playerId: string;
}

export const createAPI = async (name: string): Promise<CreateResponse> => {
  const response = await axios.post<CreateResponse>(`${api}auth/create`, {
    name,
  });
  return response.data; 
};

export const joinAPI = async (sessionId: string, name: string): Promise<JoinResponse> => {
  const response = await axios.post<JoinResponse>(`${api}auth/join`, {
    sessionId,
    name,
  });
  return response.data;
};
