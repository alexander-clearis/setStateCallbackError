type SubscriberCallbackMethod = () => void;

/**
 * Manages subscriptions
 * @typeParam  Type - the type of Object subscribed to
 */
export class Subscribable {
    private _registeredCallbacks: Set<SubscriberCallbackMethod> = new Set<SubscriberCallbackMethod>()


    /**
     * Calls all registered callbacks
     * To register a callback {@link subscribe}
     * @protected
     * @internal Because the _registeredCallback array can be modified, during the foreach loop, a new instance of the array must be created.
     */
    protected trigger(): void
    /**
     * Calls all registered callbacks
     * @param value - Object that should be handed down to the callbacks
     * To register a callback {@link subscribe}
     * @protected
     * @deprecated
     * @internal Because the _registeredCallback array can be modified, during the foreach loop, a new instance of the array must be created.
     */

    protected trigger(): void {
        const registered = [...this._registeredCallbacks]
        registered.forEach(callback => {
            ExecuteCallback(callback);
        })
    }

    /**
     * @param callback - function that should be called when {@link Subscribable.trigger} is called
     * @typeParam  Type - the type of Object subscribed to
     * @returns the class subscribed to, and the {@link callback}
     * @Deprecated - Prefereds usagas should be a  named function that calls the protected subscribe fn, so we can have more debug information when the callback is called.
     */
    public subscribe(callback: SubscriberCallbackMethod): [Subscribable, SubscriberCallbackMethod] {
        this._registeredCallbacks.add(callback)
        return [this, callback];
    }

    /**
     * @param callback - function that is returned by {@link subscribe}
     */
    public unsubscribe(callback: SubscriberCallbackMethod) {
        this._registeredCallbacks.delete(callback)
    }

}

let BatchDepth: number = 0;
const BatchCallbacks = new Set<() => void>();

function ExecuteCallback(fn: SubscriberCallbackMethod): void {
    if (!!BatchDepth) {
        BatchCallbacks.add(fn)
    } else {
        (fn as () => void)()
    }
    return;
}

export function Batch(fn: () => void) {
    BatchDepth++;
    if (BatchDepth >= 1000) {
        throw new Error("Batched Loop detected!")
    }
    try {
        fn();
    } finally {
        BatchDepth--;
        if (!BatchDepth)
            BatchCallbacks.forEach(called => ExecuteCallback(called));
        BatchCallbacks.clear();
    }
}





