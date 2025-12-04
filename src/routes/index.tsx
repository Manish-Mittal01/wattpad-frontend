import { createBrowserRouter } from "react-router";
import App from "@/App";
import MainLayout from "@/layout/mainLayout";
import Home from "@/pages/home";

const router = createBrowserRouter([
    {
        // no path on this parent route, just the component
        Component: App,
        children: [
            {
                Component: MainLayout,
                children: [
                    {
                        path: "/",
                        index: true,
                        loader: async ({ params }) => {
                            // const team = await fetchTeam(params.teamId);
                            // return { name: team.name };
                        },
                        Component: Home
                    },
                ],
            },
        ]
    }
]);


export default router;