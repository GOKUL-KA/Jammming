import styles from './Menus.module.css'
import Song from './Song';
function AddToPlayList({playlist, handleRemove}){
    

  return (
    <div className={styles.container}>
      <input type="text" name="Playlist Name" placeholder='Playlist'  className={styles['playlist-name']}/>
        <ul>
          {playlist.map((song, i) => <Song song={song} handleAction={handleRemove} button="-" key={i} /> )}
        </ul>
      <button type="button" className={styles.addToPlaylistButton} >Save Playlist</button>
    </div>
  )
} 

export default AddToPlayList;
