import Dropdown from "../../../../components/Dropdown";
import styles from "./Notification.module.scss";

const notifications = [
  { id: 1, content: "Bài học mới vừa được thêm", time: "2 giờ trước" },
  {
    id: 2,
    content: "Có người trả lời bình luận của bạn",
    time: "1 ngày trước",
  },
];

function Notification() {
  const trigger = (
    <>
      🔔 <span className={styles.badge}>{notifications.length}</span>
    </>
  );

  return (
    <Dropdown trigger={trigger} label="Thông báo">
      <h3>Thông báo</h3>
      <ul className={styles.list}>
        {notifications.map((item) => (
          <li key={item.id}>
            <p>{item.content}</p>
            <time>{item.time}</time>
          </li>
        ))}
      </ul>
    </Dropdown>
  );
}

export default Notification;
