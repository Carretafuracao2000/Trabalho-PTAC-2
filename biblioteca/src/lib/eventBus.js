
let listeners = [];

/
export function subscribe(listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((item) => item !== listener);
  };
}

/
export function emit(message) {
  listeners.forEach((listener) => listener(message));
}
