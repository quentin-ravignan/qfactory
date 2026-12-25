"""Recrée classic/ et matrix/ à partir des quatre pages de la racine.

Ces deux dossiers montrent un seul style, sans la liste Matrix / Classic.
À relancer après chaque modification d'une page HTML : python3 looks.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PAGES = ['index.html', 'projets.html', 'tech.html', 'contact.html']
LOOKS = {'classic': 'pro', 'matrix': 'matrix'}


def once(pattern, repl, text, page):
    text, n = re.subn(pattern, repl, text, count=1, flags=re.S)
    if not n:
        raise SystemExit(f'{page} : introuvable : {pattern}')
    return text


for folder, look in LOOKS.items():
    (ROOT / folder).mkdir(exist_ok=True)
    for page in PAGES:
        html = (ROOT / page).read_text(encoding='utf-8')
        html = once(r'<html\b', f'<html data-only="{look}" data-root="../"', html, page)
        html = once(r'\s*<div class="dd"><select id="look".*?</select></div>', '', html, page)
        # Les liens entre pages restent dans le dossier ; les fichiers partagés sont à la racine.
        html = re.sub(r'(href|src)="(?=(?:look\.js|site\.js|pro\.js|site\.css|pro\.css|img/|admin/))', r'\1="../', html)
        (ROOT / folder / page).write_text(html, encoding='utf-8')
