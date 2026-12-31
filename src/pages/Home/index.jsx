import { Link } from "react-router-dom";
import styles from "./Home.module.scss";

function Home() {
  return (
    <div className={styles.page}>
      <h1>Trang chủ</h1>
      <p>Chào mừng bạn đến với ứng dụng F8 Zoom Day 37.</p>
      <div className={styles.links}>
        <Link to="/profile">Hồ sơ</Link>
        <Link to="/modal-demo">Modal demo</Link>
        <Link to="/scroll-demo">Scroll demo</Link>
      </div>
    </div>
  );
}

export default Home;