import styles from './BoardCard.module.css';

type Props = {
  title: string;
  isDone: boolean;
}

export function BoardCard({ title }: Props) {
  return (
    <div className={styles.card}>
      <p>{title}</p>
    </div>
  );
}
