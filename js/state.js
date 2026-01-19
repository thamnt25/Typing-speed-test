let listeners = new Map();

export function subscribe(prop, handler) {
    if (!listeners.has(prop)) {
        listeners.set(prop, new Set());
    }
    listeners.get(prop).add(handler);
    return () => {listeners.get(prop).delete(handler)};
}


export const state = new Proxy(
    {   timer: {minutes: 0, seconds: 0},
        finish: false
    }, 
    {
     set(target, prop, value) {
        target[prop] = value;
        if (listeners.has(prop)) {
            if (prop === 'finish' && value || prop === 'timer') {
                listeners.get(prop).forEach(handler => {
                    handler(value);
                });
            } 
        }
        return true;
     }
});
