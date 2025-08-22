import {Component, type ComponentChildren} from "preact";
import {HashDisplayChild, HashDisplayParent} from "./RandomNumberDisplay.tsx";

export class App extends Component<any, any> {

    render(): ComponentChildren {
        return <div>
            <HashDisplayParent>
                <HashDisplayChild/>
            </HashDisplayParent>
        </div>
    }
}
