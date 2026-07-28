
import styles from './Menus.module.css'

function Song({song, handleAction, button}){
  return (
    <li>
      <div className={styles.songItem}>
        
        <div>
          <h2 className={styles['song-title']}>{song.title}</h2>
          <h3 className={styles['song-artist']}>{song.artist}</h3>
        </div>
        
        <button className={styles['action-button']} onClick={() => handleAction(song)}>{button}</button>

      </div>

    </li>
  )
}

export default Song;
