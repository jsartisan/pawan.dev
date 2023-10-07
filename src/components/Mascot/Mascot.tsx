import React from "react";

import styles from "./styles.module.css";

function Mascot() {
  return (
    <div className={styles["outer-container"]}>
      <div className={styles.container}>
        <img src="/mandala.svg" className={styles.mandala} alt="" />
      </div>
      <img src="/avatar.png" alt="" className={styles.avatar} />
    </div>
  );
}

export { Mascot };
