import style from './Header.module.css'
function Header() {

  return (
    <div className={style.container}>
      <h1 className={style.heading}>JA<span style={{color: '#7559E7' }}>MMM</span>ING</h1>
    </div>
  )
}

export default Header;
