---
title: Forbind jeres regnskabssystem
description: Få fakturaerne over i Dinero eller e-conomic uden at skrive dem to gange.
keywords:
  - Kan vi forbinde e-conomic?
  - Virker det med Dinero?
  - Kan vi bruge et andet regnskabssystem?
  - Hvorfor kan jeg ikke rette kunden i FlowAgent?
changes:
  - 2026-12-27 | Kunder, varer og leverandører bliver hentet, når systemet er forbundet
  - 2026-12-27 | Ny side om at forbinde Dinero eller e-conomic
---

Når regnskabssystemet er forbundet, sender FlowAgent fakturaerne over i det, så du ikke skriver dem to gange.

**Hvem kan:** Administratorer.

1. Tryk på dine initialer, vælg **Indstillinger** og **Integrationer**.

   ![Integrationer med Dinero og e-conomic](billeder/integrationer.webp)

2. Tryk **Forbind** ud for **Dinero** eller **e-conomic**.
3. Log ind i regnskabssystemet, og giv adgang.
4. Vælg konti på den side, der kommer frem, og gem. Spørg jeres bogholder, hvis du er i tvivl. Du kan rette det senere under **Opsætning**.

Jeres kunder, varer og leverandører bliver hentet ind i FlowAgent med det samme og derefter hver halve time.

I kan have ét regnskabssystem forbundet ad gangen.

## Vælg, hvem der sender fakturaen
Tryk **Opsætning**, og find **PDF-kilde**. Fra start laver og sender Dinero eller e-conomic fakturaen, når du trykker **Godkend og send** i FlowAgent. Vil I bruge FlowAgents egen faktura, vælger du **Brug system-PDF**. Den bliver bogført i regnskabssystemet i begge tilfælde.

## Når data styres et andet sted
Under **Dataejerskab** bestemmer du, om kunder, kontaktpersoner eller produkter vedligeholdes i et andet system. Er det slået til, kan de ikke oprettes eller rettes i FlowAgent.

Det er som regel forklaringen, når en kundes adresse ikke kan rettes.

## Hvis I ikke har et regnskabssystem
I kan godt sende fakturaer på mail alligevel. FlowAgent giver dem selv et nummer fra 1, så ret det, før I sender den første: se siden [Sæt fakturering op](../faktura/saet-fakturering-op.md). I kan ikke sende EAN, og I skal selv bogføre fakturaerne.

## Hvis I afbryder
**Afbryd** virker med det samme uden at spørge. Send først de fakturaer, der er i gang, for det kan I ikke bagefter. Kunder, varer og fakturaer bliver i FlowAgent, men betalinger kommer ikke længere over. Nye fakturaer får FlowAgents egne numre.
