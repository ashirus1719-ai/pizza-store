import "../styles/NotFound.css";
import logo4040 from "../assets/noteFoundpn.png"

function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound-content">
        
        <div className="notfound-left">
          <h1>Страница не найдена</h1>

          <p>
            Проверьте корректность введенного адреса
            <br />
            или повторите попытку позже
          </p>

          <div className="notfound-buttons">
            <button className="home-btn">← На главную</button>
            <button className="refresh-btn">Обновить</button>
          </div>
        </div>

        
        <div className="notfound-right">
          <img
            src={logo4040}
            alt="404"
          />

          
        </div>
      </div>
    </div>
  );
}

export default NotFound;
