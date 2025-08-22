import {Subscribable} from "./Subscribable/Subscribable.ts";

/**
 * Singleton class that handles the async rendering dependency.
 * This class is used to trigger a re-render of components that depend on async data.
 * It is a subscribable class, so components can subscribe to it and be notified when the value changes.
 */
class AsyncHashProvider extends Subscribable  {
    private static _instance: AsyncHashProvider;

    public value: number | undefined = undefined;

    public static get instance(): AsyncHashProvider {
        if (!this._instance) {
            this._instance = new AsyncHashProvider();
        }
        return this._instance;
    }


    Mount() {
        console.log("AsyncRenderDependency mounted");
        setTimeout(() =>{
            console.log("AsyncRenderDependency timeout triggered - value set to random number");
            this.value = Math.random();
            console.log("AsyncRenderDependency value:", this.value);
            this.trigger();
        }, 0)
    }




}


export default AsyncHashProvider.instance;