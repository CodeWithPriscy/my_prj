// components/Navbar.js
function Navbar() {
  return (
    <nav style={{display:'flex',justifyContent:'space-between',padding:'1em',background:'#1976d2',color:'#fff'}}>
      <div style={{fontWeight:'bold'}}>Connexes</div>
      <div>
        <a href="/" style={{margin:'0 1em',color:'#fff'}}>Home</a>
        <a href="/incidents" style={{margin:'0 1em',color:'#fff'}}>Incident</a>
        <a href="/engineers" style={{margin:'0 1em',color:'#fff'}}>Engineer</a>
        <span style={{margin:'0 1em'}}>🔔</span>
        <button style={{marginLeft:'1em'}}>Logout</button>
      </div>
    </nav>
  );
}
export default Navbar;
