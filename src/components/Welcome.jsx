import "./Welcome.css";
function Welcome({ onStart }) {
  return (
    <div>
      <h1>Добро пожаловать</h1>
      <button  class="welcome-button" onClick={onStart}>Перейти</button>
    </div>
  );
}

export default Welcome;