import Dropdown from "../../../../components/Dropdown";
import styles from "./MyCourses.module.scss";

const courses = [
  { id: 1, icon: "📘", title: "HTML CSS Pro", progress: 80 },
  { id: 2, icon: "📗", title: "JavaScript Pro", progress: 45 },
  { id: 3, icon: "📙", title: "ReactJS", progress: 10 },
];

function MyCourses() {
  return (
    <Dropdown trigger="Khóa học của tôi" label="Khóa học của tôi">
      <h3 className={styles.heading}>Khóa học của tôi</h3>
      <ul className={styles.list}>
        {courses.map((course) => (
          <li key={course.id} className={styles.item}>
            <span className={styles.icon}>{course.icon}</span>
            <div className={styles.info}>
              <h4>{course.title}</h4>
              <progress value={course.progress} max="100" />
              <p>Hoàn thành {course.progress}%</p>
            </div>
          </li>
        ))}
      </ul>
    </Dropdown>
  );
}

export default MyCourses;
