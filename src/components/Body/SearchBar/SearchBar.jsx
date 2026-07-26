import styles from './SearchBar.module.css'

function SearchBar({handleSearch, searchVal, handleChange}) {
     
  return (
    <form className={styles.searchContainer} onSubmit={handleSearch}>
      <input className={styles.searchInput} type="text" name="search" value={searchVal} onChange={handleChange} placeholder="Search..." />
      <button className={styles.searchButton}>Search</button>
    </form>

  ) 
}

export default SearchBar;
