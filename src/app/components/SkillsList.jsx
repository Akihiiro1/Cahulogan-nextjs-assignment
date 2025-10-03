import styles from './SkillsList.module.css';

export default function SkillsList() {
  return (
    <div className={styles.skills}>
      <h3>My Skills</h3>
      <ul>
        <li>Coding</li>
        <li>Cooking</li>
        <li>Playing</li>
      </ul>
    </div>
  );
}
