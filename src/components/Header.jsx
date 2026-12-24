import { Moon, Sun } from "lucide-react";
import useDimensions from "../utils/useDimensions";

const Header = ({ theme, toggleTheme, isLight }) => {
  const dimensions = useDimensions();

  return (
    <header>
      <h1 style={{ color: theme.h1Title }}>Todo List</h1>
      <button onClick={toggleTheme}>
        {dimensions.width < 480 ? (
          isLight ? <Moon /> : <Sun />
        ) : (
          <span>Passer en mode {isLight ? "Dark" : "Light"} Mode</span>
        )}  
      </button>
    </header>
  );
};

export default Header;
