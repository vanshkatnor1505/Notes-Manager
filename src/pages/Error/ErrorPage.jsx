import { useRouteError } from "react-router-dom";
import styles from "./ErrorPage.module.css";

export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <div className={styles.container}>
      <h1>😵 Something went wrong</h1>
      <p>
        {error?.statusText || error?.message || "Unexpected error occurred"}
      </p>

      <a href="/" className={styles.link}>
        Go back home
      </a>
    </div>
  );
}
