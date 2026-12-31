import { Link } from "react-router-dom";
import Dropdown from "../../../../components/Dropdown";
import avatar from "../../../../assets/react.svg"; // thay bằng avatar của bạn
import styles from "./UserMenu.module.scss";

const user = { name: "Nguyễn Văn A", username: "@nguyenvana" };

function UserMenu() {
  const trigger = (
    <span className={styles.trigger}>
      <img className={styles.avatar} src={avatar} alt="" />
      {user.name}
    </span>
  );

  return (
    <Dropdown trigger={trigger} label="Menu người dùng">
      <div className={styles.user}>
        <img className={styles.avatar} src={avatar} alt="" />
        <div>
          <strong>{user.name}</strong>
          <p>{user.username}</p>
        </div>
      </div>

      <ul className={styles.menu}>
        <li>
          <Link to="/profile">Trang cá nhân</Link>
        </li>
        <li>
          <button type="button">Cài đặt</button>
        </li>
        <li>
          <button type="button">Đăng xuất</button>
        </li>
      </ul>
    </Dropdown>
  );
}

export default UserMenu;
