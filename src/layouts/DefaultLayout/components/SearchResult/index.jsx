import styles from "./SearchResult.module.scss";

function SearchResult({ sections }) {
  return (
    <div className={styles.panel}>
      {sections.map((section) => (
        <section key={section.title}>
          <div className={styles.heading}>
            <h3>{section.title}</h3>
            <button type="button">Xem thêm</button>
          </div>

          <ul className={styles.list}>
            {section.items.map((item) => (
              <li key={item.id} className={styles.item}>
                <span className={styles.icon}>{item.icon}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default SearchResult;
