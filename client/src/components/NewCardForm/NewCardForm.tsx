import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCard } from '../../api/cards';
import styles from "./NewCardForm.module.css";

export function NewCardForm() {
  const [title, setTitle] = useState('');
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
      setTitle('');
    }
  });

  const handleAddClick = () => {
    if (!title.trim()) return;
    mutate(title); 
  };

  return (
    <div className={styles.form}>
      <input 
        className={styles.input} 
        placeholder="Название карточки" 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button 
        className={styles.button} 
        type="button"
        onClick={handleAddClick}
      >
        Добавить
      </button>
    </div>
  );
}
