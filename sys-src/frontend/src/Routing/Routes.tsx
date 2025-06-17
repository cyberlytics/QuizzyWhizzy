import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import HomePage from "../Pages/HomePage";
import JoinPage from "../Pages/JoinPage";
import CreatePage from "../Pages/CreatePage";
import LobbyPage from "../Pages/LobbyPage";
import QuestionPage from "../Pages/QuestionPage";
import ResultPage from "../Pages/ResultPage";
import InterimResultPage from "../Pages/InterimResultPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {path: "", element: <HomePage />},
            {path: "join", element: <JoinPage />},
            {path: "create", element: <CreatePage />},
            {
                path: "lobby",
                children: [
                    { path: "", element: <LobbyPage /> },
                    { path: "question", element: <QuestionPage /> },
                    { path: "interimResult", element: <InterimResultPage /> },
                ]
            },
            {path: "question", element: <QuestionPage />},
            {path: "interimResult", element: <InterimResultPage />},
            {path: "result", element: <ResultPage />},
        ]
    }
])