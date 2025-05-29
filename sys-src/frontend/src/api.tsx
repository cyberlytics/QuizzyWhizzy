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
  try {
  const response = await axios.post<CreateResponse>(`${api}auth/create`, {
    name,
  });
  return response.data; 
}
catch (error: any) {
  if (axios.isAxiosError(error) && error.response) {
    const message = error.response.data?.message || "Unknown error occurred";
    throw new Error(`Error creating session: ${message}`);
  } else {
    throw new Error("Network error or unexpected error occurred");
  }
}
};

export const joinAPI = async (sessionId: string, name: string): Promise<JoinResponse> => {
  try {
  const response = await axios.post<JoinResponse>(`${api}auth/join`, {
    sessionId,
    name,
  });
  return response.data;
  } catch (error: any) {
      if (axios.isAxiosError(error) && error.response) {
        const message = error.response.data?.message || "Unknown error occurred";
        throw new Error(`Error joining session: ${message}`);
      } else {
        throw new Error("Network error or unexpected error occurred");
        }
    }
};
