import "./App.css";
import GlobalStyles from "./components/GlobalStyles";
import MenuList from "./components/MenuList/MenuList";
import menu from "../menu.json";

function App() {
  return (
    <>
      <GlobalStyles />
      <MenuList data={menu} />
    </>
  );
}

export default App;
