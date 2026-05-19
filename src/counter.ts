export function setupCounter(buttonEl: HTMLButtonElement, displayEl: HTMLElement): void {
  let count = 0;
  const render = () => {
    displayEl.textContent = String(count);
  };
  buttonEl.addEventListener("click", () => {
    count += 1;
    render();
  });
  render();
}
