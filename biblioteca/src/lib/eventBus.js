// Event bus (Observer): quem quer ouvir se inscreve; quem quer avisar emite.
let listeners = [];

// Inscreve uma função e devolve outra função para cancelar a inscrição
export function subscribe(listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((item) => item !== listener);
  };
}

// Avisa todos os inscritos
export function emit(message) {
  listeners.forEach((listener) => listener(message));
}
