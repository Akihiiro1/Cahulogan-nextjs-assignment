"use client";
import Image from "next/image";
import styles from "./page.module.css";

export default function Page() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.imageWrapper}>
          <Image
            src="https://picsum.photos/500"
            alt="Random profile"
            fill
            className={styles.profileImage}
          />
        </div>
        <h1 className={styles.name}>Richard Cahulogan</h1>
        <p className={styles.desc}>IT Student & Batak Magpa baby</p>
        <p className={styles.age}>Age: 20</p>
      </div>

      <div className={styles.skillsBox}>
        <h2>My Skills</h2>
        <div className={styles.skillsRow}>
          <span>💻 Coding</span>
          <span>🍳 Cooking</span>
          <span>🎮 Playing</span>
        </div>
      </div>
    </div>
  );
}
