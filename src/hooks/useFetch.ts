import { useEffect, useState } from "react";

type ReturnType = {
  loading: boolean;
  error?: string | null;
  data: string | null;
};

const useFetch = (url: string): ReturnType => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("cannot fetch data");
        return res.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [url]);

  return { loading, error, data };
};

export default useFetch;
