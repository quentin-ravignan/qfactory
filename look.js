/* Choix du style avant l'affichage de la page : 'matrix' (par défaut) ou 'pro'.
   Un lien avec ?look=classic (ou pro) ou ?look=matrix ouvre directement la version voulue. */
{
  let look = new URLSearchParams(location.search).get('look');
  if (look === 'classic') look = 'pro';
  try {
    if (look === 'pro' || look === 'matrix') localStorage.setItem('look', look);
    else look = localStorage.getItem('look');
  } catch {}
  document.documentElement.dataset.look = look === 'pro' ? 'pro' : 'matrix';
}
