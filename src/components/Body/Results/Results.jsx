import styles from './Results.module.css'

function Song({song}){
  return (
    <li>
      <div className={styles.songItem}>
        
        <div>
          <h2 className={styles['song-title']}>{song.title}</h2>
          <h3 className={styles['song-artist']}>{song.artist}</h3>
        </div>
        
        <h2 className={styles['add-button']}>+</h2>

      </div>

    </li>
  )
}

function Results({ songs }){
  return  (
    <div className={styles.container}>
    <h1 className={styles.results}>Results</h1>
    <ul>
     {songs.map((song, i) => <Song song={song} key={i} />)}
    </ul>
    </div>
  )
}

export default Results;
