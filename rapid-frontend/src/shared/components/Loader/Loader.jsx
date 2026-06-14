import styles from './Loader.module.scss'

// function Loader() {
//   return (
//     <div className={styles.loader} role="status" aria-label="Loading">
//       <div className={styles.spinner} />
//       <span className="sr-only">Loading...</span>
//     </div>
//   )
// }

function Loader({ size = 40 }) {
  return (
    <div className={styles.loader} role="status" aria-live="polite" aria-label="Loading">
      <div
        className={styles.spinner}
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default Loader
