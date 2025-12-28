import { createRoot } from "react-dom/client";
import Clicker from "./clicker";
import PreviousClicker from "./previous-clicker";
import InputFocus from "./input-focus";
import RickAndMorty from "./rick-and-morty";
import LazyStateInit from "./hooks/LazyStateInit";

const App = () => {
    return (
        <div>
            {/*<Clicker />*/}
            {/*<PreviousClicker />*/}
            {/*<InputFocus />*/}
            <RickAndMorty />
            {/*<LazyStateInit/>*/}
        </div>
    );
};

createRoot(document.getElementById("root")!).render(<App />);
