import { useRef, useState } from "react";
import useClickOutside from "../../../../hook/useClickOutside";
import SearchResult from "../SearchResult";
import styles from "./SearchForm.module.scss";

const sections = [
  {
    title: "KHÓA HỌC",
    items: [
      {
        id: 1,
        icon: "📘",
        title: "JavaScript Cơ Bản",
        description: "Dành cho người mới bắt đầu",
      },
      {
        id: 2,
        icon: "📗",
        title: "JavaScript Nâng Cao",
        description: "Closure, this, prototype",
      },
      {
        id: 3,
        icon: "📙",
        title: "JavaScript Pro",
        description: "Khóa học đầy đủ và thực chiến",
      },
    ],
  },
];

function SearchForm() {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useClickOutside(wrapperRef, isOpen, () => setIsOpen(false));

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <input
        className={styles.input}
        type="search"
        placeholder="Tìm kiếm khóa học, bài viết, video..."
        onFocus={() => setIsOpen(true)}
      />
      {isOpen && <SearchResult sections={sections} />}
    </div>
  );
}

export default SearchForm;
