import {Component, type ComponentChild} from "preact";
import AsyncHashProvider from "./AsyncHashProvider.ts";

export interface RandomNumberState {
    hash: number | undefined;
}

 abstract class HashDisplayNode extends Component<any, RandomNumberState> {

    constructor() {
        super();
        this.state = {
            hash: undefined,
        }
    }

    public componentDidMount() {
        AsyncHashProvider.subscribe(() => {
            this.onChangeRandomNumber();
        })
    }
    public componentWillUnmount() {
        AsyncHashProvider.unsubscribe(() => {
            this.onChangeRandomNumber();
        })
    }

    onChangeRandomNumber =  () => {
        this.setState({
            hash: AsyncHashProvider.value,
        }, () => {
            console.log(this.constructor.name, this.state.hash === AsyncHashProvider.value);
        })
    };

    public abstract render(): ComponentChild
}
export class HashDisplayParent extends HashDisplayNode {

    public render(): ComponentChild {
        return <div>
            <h1>
                Parent: {this.state.hash ?? "LOADING"}
            </h1>
            {
                this.props.children
            }
        </div>;
    }
}
export class HashDisplayChild extends HashDisplayNode {

    public render(): ComponentChild {
        return  <h2>
            Child: {this.state.hash ?? "LOADING"}
        </h2>
    }
}