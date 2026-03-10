import styles from "./Button.module.css"



function Button(){
  return(

    <button className={`${styles.button} ${styles.disabled}`}>
      Apatuh
    </button>
  ) 
}

export default Button;