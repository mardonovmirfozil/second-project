import "./App.css";
import rasm1 from "/public/vite.svg";
import rasm2 from "/public/vite.svg";

function App() {
  let son = Math.round(Math.random() * 100);
  let name = "Akmal";
  let date = new Date().toLocaleDateString();

  let h1 = <h1>I love eating bananas</h1>;

  return (
    <>
      <h1>My name is: {name}</h1>
      <h3>This is a random Number: {son}</h3>
      <h3>Today is {date}</h3>
      {h1}
      <img src={rasm1} alt="" />
      <img src={rasm2} alt="" />
    </>
  );
}

export default App;
