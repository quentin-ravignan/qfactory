/* Choix du style avant l'affichage de la page : 'matrix' (par défaut) ou 'pro'.
   Un lien avec ?look=classic (ou pro) ou ?look=matrix ouvre directement la version voulue.
   Dans classic/ et matrix/, data-only impose le style, sans changer le choix gardé pour le reste du site. */
{
  const only = document.documentElement.dataset.only;
  let look = only || new URLSearchParams(location.search).get('look');
  if (look === 'classic') look = 'pro';
  if (!only) try {
    if (look === 'pro' || look === 'matrix') localStorage.setItem('look', look);
    else look = localStorage.getItem('look');
  } catch {}
  document.documentElement.dataset.look = look === 'pro' ? 'pro' : 'matrix';
  // Classic : fondu entre les pages, dans les navigateurs qui le permettent. Matrix a sa propre transition.
  if (look === 'pro') document.head.insertAdjacentHTML('beforeend', '<style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>');
}
