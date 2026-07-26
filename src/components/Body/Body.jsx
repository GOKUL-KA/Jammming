import SearchBar from './SearchBar/SearchBar';
import Results from './Results/Results';
import { useState } from 'react';
import { getSongs } from '../../js/getData.js';

import style from './Body.module.css'


function Body() {
    
  const [songs, setSongs] = useState([]);
  const [searchVal, setSearchVal] = useState('');

  async function handleSearch(e){
    e.preventDefault();
    const fetchedSongs = await getSongs();
    setSongs(fetchedSongs); 
    console.log('Songs fetched')
  }

  function onChange(e){
    setSearchVal(e.target.value);
  }

  return (
    <div className={`${style.bg} ${style.font}`}>
    <SearchBar  handleSearch={handleSearch} searchVal={searchVal} handleChange={onChange}/>
    <Results songs={songs} />
    </div>
  )
}

export default Body;
