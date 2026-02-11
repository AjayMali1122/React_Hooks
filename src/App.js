import Counter from "./components/hooks-practice/Counter";
import Toggle from "./components/hooks-practice/Toggle";
import ColorChanger from "./components/hooks-practice/ColorChanger";
import SimpleForm from "./components/hooks-practice/SimpleForm";
import TitleCounter from "./components/hooks-practice/TitleCounter";
import UserSearch from "./UserSearch";
import Clock from "./components/hooks-practice/Clock";
import WindowWidth from "./components/hooks-practice/WindowWidth";
import FocusInput from "./components/hooks-practice/FocusInput";
import Stopwatch from "./Stopwatch";

function App() {
  return (
    <div>
      <Counter />
      <Toggle />
      <ColorChanger />
      <SimpleForm />
      <TitleCounter />  
            <UserSearch />

      <Clock />
      <WindowWidth />
      <FocusInput />
      <Stopwatch />
    </div>
  );
}

export default App;

