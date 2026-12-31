import { Link } from "react-router-dom";
import logo from "../../../../assets/images/logo-f8.png";
import styles from "./AppLogo.module.scss";

function AppLogo() {
  return (
    <Link to="/" className={styles.logo}>
      <img src={logo} alt="F8" />
      <span>Học Lập Trình Để Đi Làm</span>
    </Link>
  );
}

export default AppLogo;
