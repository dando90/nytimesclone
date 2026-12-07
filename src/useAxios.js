import { useEffect, useState } from "react";
import demoArticles from "./demoArticles.json";

const useAxios = (url) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = () => {
      setIsLoading(true);
      setError("");
      setData(null);
      try {
        const request = new URLSearchParams(url);
        const section = request.get("section");
        if (section !== null) {
          setData({ results: demoArticles.sections[section]?.results ?? [] });
        } else if (request.has("day")) {
          setData({ response: { docs: demoArticles.today.response.docs } });
        } else {
          const query = (request.get("q") ?? "").trim().toLowerCase();
          const docs = demoArticles.search.response.docs.filter((article) =>
            `${article.headline.main} ${article.abstract}`
              .toLowerCase()
              .includes(query)
          );
          setData({ response: { docs } });
        }
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return {
    isLoading,
    error,
    data,
  };
};

export default useAxios;
