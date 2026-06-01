import styles from "./Categories.module.css";
function Categories({ onStyleSelect }) {
  const stylesList = [
    {
      label: "Casual",
      image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&q=80",
      className: styles.casual,
      value: "Casual"
    },
    {
      label: "Formal",
      image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80",
      className: styles.formal,
      value: "Formal"
    },
    {
      label: "Party",
      image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&q=80",
      className: styles.party,
      value: "Party"
    },
    {
      label: "Gym",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=80",
      className: styles.gym,
      value: "Gym"
    }
  ];
  return <div className={styles.container}>
      <div className={styles.box}>
        <h2 className={styles.title}>BROWSE BY DRESS STYLE</h2>
        <div className={styles.grid}>
          {stylesList.map((style) => <div
    key={style.label}
    className={`${styles.card} ${style.className}`}
    onClick={() => onStyleSelect(style.value)}
  >
              <span className={styles.cardLabel}>{style.label}</span>
              <img src={style.image} alt={`${style.label} fashion style`} className={styles.cardImg} referrerPolicy="no-referrer" />
            </div>)}
        </div>
      </div>
    </div>;
}
export {
  Categories as default
};
