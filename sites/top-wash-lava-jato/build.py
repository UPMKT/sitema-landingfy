#!/usr/bin/env python3
"""Gera o index.html final a partir de src.template.html.

Injeta as imagens de assets/ como data: URIs (para o HTML funcionar sozinho)
e monta os links wa.me com a mensagem já preenchida de cada CTA.

Uso: python3 build.py
"""
import base64
import urllib.parse
from pathlib import Path

ROOT = Path("/home/user/sitema-landingfy/sites/top-wash-lava-jato")
ASSETS = ROOT / "assets"
TEMPLATE = ROOT / "src.template.html"

PHONE = "5585986912562"


def data_uri(name: str, mime: str) -> str:
    raw = (ASSETS / name).read_bytes()
    return f"data:{mime};base64,{base64.b64encode(raw).decode()}"


def wa(msg: str) -> str:
    """Link que abre a conversa no WhatsApp com a mensagem já escrita."""
    return f"https://wa.me/{PHONE}?text={urllib.parse.quote(msg)}"


ICON_WA = (
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'
    '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.33 4.95L2.05 22l5.25-1.38'
    'a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.82 '
    '14.16c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.1.11-1.78-.11-.41-.13-.94-.3-1.6-.6-2.83-1.22-'
    '4.67-4.08-4.81-4.27-.14-.19-1.16-1.54-1.16-2.93 0-1.39.73-2.08.99-2.36.26-.28.57-.35.76-'
    '.35s.38 0 .55.01c.18.01.41-.07.64.49.24.58.81 2 .88 2.14.07.14.12.31.02.5-.09.19-.14.31-'
    '.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.28.71 1.17 1.52 1.9 1.05.94 1.93 1.23 '
    '2.21 1.37.28.14.44.12.61-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.63-.14.26.09 1.66.78 '
    '1.94.92.28.14.47.21.53.33.07.12.07.68-.17 1.36z"/></svg>'
)

GERAL = "Olá! Vim pelo site da Top Wash e queria saber mais sobre os serviços de lavagem. 🚗"

REPLACEMENTS = {
    "{{LOGO}}": data_uri("logo.webp", "image/webp"),
    "{{FAV180}}": data_uri("favicon.png", "image/png"),
    "{{FAV32}}": data_uri("favicon-32.png", "image/png"),
    "{{ICON_WA}}": ICON_WA,

    "{{WA_HEADER}}": wa(GERAL),
    "{{WA_HERO}}": wa(GERAL),
    "{{WA_FLOAT}}": wa(GERAL),
    "{{WA_BAR}}": wa(GERAL),
    "{{WA_FINAL}}": wa(GERAL),
    "{{WA_FOOTER}}": wa(GERAL),

    "{{WA_LAVAR}}": wa(
        "Olá! Vim pelo site da Top Wash e quero o serviço de Lavar e Aspirar (R$ 35). "
        "Como está o movimento aí agora?"
    ),
    "{{WA_CERA}}": wa(
        "Olá! Vim pelo site da Top Wash e quero o serviço Lava + Cera de carnaúba (R$ 45). "
        "Como está o movimento aí agora?"
    ),
    "{{WA_GRANDE}}": wa(
        "Olá! Vim pelo site da Top Wash. Meu carro é grande (SUV/picape) e queria consultar "
        "o valor da lavagem."
    ),
    "{{WA_FIDELIDADE}}": wa(
        "Olá! Vim pelo site da Top Wash e quero saber como funciona o cartão do Plano Fidelidade "
        "(a cada 9 lavagens, a 10ª é grátis)."
    ),
    "{{WA_BASICO}}": wa(
        "Olá! Vim pelo site da Top Wash e quero assinar o Clube do Carro Limpo — Plano Básico "
        "(R$ 99/mês)."
    ),
    "{{WA_PREMIUM}}": wa(
        "Olá! Vim pelo site da Top Wash e quero assinar o Clube do Carro Limpo — Plano Premium "
        "(R$ 139/mês)."
    ),
    "{{WA_VIP}}": wa(
        "Olá! Vim pelo site da Top Wash e quero assinar o Clube do Carro Limpo — Plano VIP "
        "(R$ 179/mês)."
    ),
    "{{WA_LOJA1}}": wa(
        "Olá! Vim pelo site da Top Wash e queria falar sobre a Loja 01 "
        "(Rua Idelfonso Albano, 2185)."
    ),
    "{{WA_LOJA2}}": wa(
        "Olá! Vim pelo site da Top Wash e queria falar sobre a Loja 02 "
        "(Rua Maestro Lisboa, 800)."
    ),
    "{{WA_HORARIO}}": wa(
        "Olá! Vim pelo site da Top Wash e queria tirar uma dúvida sobre o atendimento de vocês."
    ),
}

html = TEMPLATE.read_text(encoding="utf-8")
for token, value in REPLACEMENTS.items():
    if token not in html:
        raise SystemExit(f"Token ausente no template: {token}")
    html = html.replace(token, value)

leftovers = [line for line in html.splitlines() if "{{" in line]
if leftovers:
    raise SystemExit(f"Tokens não substituídos: {leftovers[:3]}")

(ROOT / "index.html").write_text(html, encoding="utf-8")
print(f"index.html gerado com {len(html):,} caracteres")
