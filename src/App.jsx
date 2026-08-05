import { useRoutes } from "react-router-dom";
import ShowCreators from "./pages/ShowCreators.jsx";
import { supabase } from "./client.js";
import { useEffect, useState } from "react";
import AddCreator from "./pages/AddCreator.jsx";
import EditCreator from "./pages/EditCreator.jsx";
import ViewCreator from "./pages/ViewCreator.jsx";
import "./App.css";

function App() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getCreators() {
      const { data, error: fetchError } = await supabase
        .from("creators")
        .select("*")
        .order("id", { ascending: true });

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setCreators(data ?? []);
      }
      setLoading(false);
    }

    getCreators();
  }, []);

  const routes = useRoutes([
    {
      path: "/",
      element: (
        <ShowCreators creators={creators} loading={loading} error={error} />
      ),
    },
    {
      path: "/new",
      element: <AddCreator setCreators={setCreators} />,
    },
    {
      path: "/creators/:id",
      element: <ViewCreator />,
    },
    {
      path: "/creators/:id/edit",
      element: <EditCreator setCreators={setCreators} />,
    },
  ]);

  return routes;
}

export default App;
