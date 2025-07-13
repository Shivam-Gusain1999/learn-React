import styles from "./button-container.module.css";
const Buttoncontainer = ({buttonclick, keyDownButton}) => {
  const buttonlist = [
    "C",
    "1",
    "2",
    "3",
    "4",
    "-",
    "5",
    "6",
    "+",
    "7",
    "8",
    "/",
    "=",
    "9",
    "*",
    ".",
    "0",
  ];

  return (
    <div className={styles.buttoncontainer}>
      {buttonlist.map((list) => (
        <button className={styles.buttons} onClick={buttonclick} 
        onKeyDown={keyDownButton}
        >{list}
        </button>
      ))}
    </div>
  );
};
export default Buttoncontainer;
