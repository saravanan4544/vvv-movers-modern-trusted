const phone = '919092438897';
document.querySelector('.menu-toggle')?.addEventListener('click', () => document.querySelector('.navlinks')?.classList.toggle('open'));
function sendQuote(event){
  event.preventDefault();
  const data = new FormData(event.target);
  const message = `Hello VVV Packers and Movers,%0A%0AI need a moving quote.%0AName: ${encodeURIComponent(data.get('name'))}%0APhone: ${encodeURIComponent(data.get('phone'))}%0AMove: ${encodeURIComponent(data.get('from'))} to ${encodeURIComponent(data.get('to'))}%0AService: ${encodeURIComponent(data.get('service'))}%0ADetails: ${encodeURIComponent(data.get('details'))}`;
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener');
}
