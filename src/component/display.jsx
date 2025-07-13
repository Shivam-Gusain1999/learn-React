import styles from "./display.module.css";

const Display = ({currentValue, onKeyDown}) => {
  return (
    <>
      <input className={styles.displayinput} type="text" value={currentValue} readOnly />;
    </>
  );
};

export default Display;
