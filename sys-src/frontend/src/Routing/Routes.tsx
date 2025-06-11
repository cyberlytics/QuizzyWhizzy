import { createBrowserRouter } from "react-router-dom";
import App from "../App"
import HomePage from "../Pages/HomePage";
import JoinPage from "../Pages/JoinPage";
import CreatePage from "../Pages/CreatePage";
import LobbyPage from "../Pages/LobbyPage";
import QuestionPage from "../Pages/QuestionPage";
import InterimResultPage from "../Pages/InterimResultPage";
import ResultPage from "../Pages/ResultPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {path: "", element: <HomePage />},
            {path: "join", element: <JoinPage />},
            {path: "create", element: <CreatePage />},
            {path: "lobby", element: <LobbyPage />},
            {path: "question", element: <QuestionPage />},
            {path: "interimResult", element: <InterimResultPage />},
            {path: "result", element: <ResultPage />}
        ]
    }
])