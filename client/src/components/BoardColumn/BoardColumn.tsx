import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import { useBoardFiltersStore } from "../../store/useBoardFiltersStore";
import styles from "./BoardColumn.module.css";

type Props = {
  cards: Card[];
}

export function BoardColumn(props: Props) {
  const hideDone = useBoardFiltersStore((state) => state.hideDone);

  const displayedCards = hideDone 
    ? props.cards.filter(card => !card.isDone) 
    : props.cards;

  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению</h2>
      <div className={styles.cards}>
        {displayedCards.map(card => (
          <BoardCard 
            key={card.id} 
            title={card.title} 
            isDone={card.isDone} 
          />
        ))}
      </div>
    </section>
  );
}

