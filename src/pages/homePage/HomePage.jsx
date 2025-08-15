import { FilterWidget } from "../../widgets/FilterWidget/FilterWidget";
import Messenger from "./messenger/messenger";

export const HomePage = () => {
    return (
        <div className="container">
            <FilterWidget />
            <Messenger />
        </div>
    );
}

