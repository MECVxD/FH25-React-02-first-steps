import { useState, type CSSProperties } from "react";

// import "./ItemCounter.css";
import styles from "./ItemCounter.module.css";

// const myStyles: CSSProperties = {
//   display: "flex",
//   alignItems: "center",
//   gap: 10,
//   marginTop: 10,
// };

// const productStyles: CSSProperties = {
//   width: 150,
//    color: quantity === 1 ? "red" : "black",
// };

interface Props {
  name: string;
  quantity?: number;
}

export const ItemCounter = ({ name, quantity = 1 }: Props) => {
  const [count, setCount] = useState(quantity);

  // const handleClick = () => {
  //   console.log(`Click ${name}`);
  // };

  const handleAdd = () => {
    setCount(count + 1);
  };

  const handleSubtract = () => {
    if (count === 1) {
      return;
    }

    setCount(count - 1);
  };

  return (
    <section className={styles.itemRow}>
      <span
        className={styles["item-text"]}
        style={{ color: count === 1 ? "red" : "black" }}
      >
        {name}
      </span>
      <button onClick={handleAdd}>+1</button>
      <span>{count}</span>
      <button onClick={handleSubtract}>-1</button>
    </section>
  );
};
