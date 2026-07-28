import styles from './Menus.module.css'
import Song from './Song';



function Results({ songs, handleAdd }){
  return  (
    <div className={styles.container}>
    <h1 className={styles.results}>Results</h1>
    <ul>
     {songs.map((song, i) => <Song song={song} key={i} handleAction={handleAdd} button='+' />)}
    </ul>
    </div>
  )
}

export default Results;
