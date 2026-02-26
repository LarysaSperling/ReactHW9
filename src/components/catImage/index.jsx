import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./styles.module.css";

export default function CatImage() {
  const [imgUrl, setImgUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCat = async () => {
    try {
      setError("");
      setLoading(true);

      const { data } = await axios.get("https://api.thecatapi.com/v1/images/search");
      setImgUrl(data?.[0]?.url || "");
    } catch {
      setError("Не удалось загрузить картинку. Попробуй ещё раз.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCat();
  }, []);

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Random Cat Image</h1>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.imageWrap}>
        {loading ? (
          <div className={styles.loader}>Loading...</div>
        ) : imgUrl ? (
          <img className={styles.image} src={imgUrl} alt="Random cat" />
        ) : null}
      </div>

      <button
        className={styles.button}
        onClick={fetchCat}
        disabled={loading}
        type="button"
      >
        {loading ? "Loading..." : "Load New Image"}
      </button>
    </div>
  );
}