import SearchBar from './SearchBar/SearchBar';
import Results from './Menus/Results';
import AddToPlayList from './Menus/AddToPlayList.jsx';
import { useState } from 'react';
import { getSongs } from '../../js/getData.js';

import style from './Body.module.css'


function Body() {
    
  const [songs, setSongs] = useState([]);
  const [searchVal, setSearchVal] = useState('');
  const [playlist, setPlaylist] = useState([]);

  async function handleSearch(e){
    e.preventDefault();
    const fetchedSongs = await getSongs();
    setSongs(fetchedSongs); 
  }

  function onChange(e){
    setSearchVal(e.target.value);
  }

  function handleAdd(song){
    setPlaylist(prevPlaylist => {
      const exist = prevPlaylist.some(item => item.title === song.title);
      return exist ? prevPlaylist : [...prevPlaylist, song];
    })

    console.log(playlist);
  }

  function handleRemove(song){
    setPlaylist(prevPlaylist => prevPlaylist.filter(item => item.title !== song.title))
  }

  return (
    <div className={`${style.bg} ${style.font}`}>
      <SearchBar  
        handleSearch={handleSearch} 
        searchVal={searchVal} 
        handleChange={onChange} 
      />
      <div className={style.menus}> 
        {songs.length > 0 && <Results songs={songs} handleAdd={handleAdd} />}
        {songs.length > 0 && <AddToPlayList playlist={playlist} handleRemove={handleRemove}/>}
      </div>
    </div>
  )
}

export default Body;
