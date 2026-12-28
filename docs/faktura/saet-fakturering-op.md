---
title: Sæt fakturering op
description: Kontonummer, EAN og betalingsbetingelser, før den første faktura.
keywords:
  - Hvor skriver jeg vores kontonummer til fakturaen?
  - Hvordan ændrer jeg betalingsfristen?
  - Hvordan slår jeg EAN til?
  - Kan vi lave en fast tekst på fakturaen?
  - Vi vil sende fakturaer fra vores regnskabssystem
changes:
  - 2026-12-27 | Ny side om at sætte afsender, betalingsfrist og afsendelse op
---

- [Afsender og kontonummer](#afsender-og-kontonummer), før I sender den første faktura
- [Afsendelse og EAN](#afsendelse-og-ean)
- [Betalingsbetingelser](#betalingsbetingelser)

**Hvem kan:** Administratorer.

Tryk på dine initialer, vælg **Indstillinger**, og fold **Økonomi** ud.

## Afsender og kontonummer
1. Vælg **Kundefakturering**, og rul ned til **Afsender**.

   ![Afsender med navn, adresse og CVR](billeder/afsender.webp)

2. Udfyld navn, adresse, **CVR-nr.**, telefon og e-mail under **Afsender**, og **Bank**, **Reg.nr.** og **Kontonr.** under **Betaling**. E-mailen er den, kunden svarer til. Felterne er tomme fra start, og FlowAgent advarer ikke, hvis de mangler på en faktura.
3. Skal I fortsætte fra jeres gamle fakturanumre, skriver du nummeret i **Næste fakturanummer**. Ellers begynder I på 1. **Feltet bliver låst, når den første faktura er sendt.** Med Dinero eller e-conomic kommer nummeret derfra.
4. Tryk **Gem ændringer**.

Oplysningerne står på tilbud og på de fakturaer, FlowAgent selv laver. Laver Dinero eller e-conomic fakturaen, bruger den oplysningerne dér.

## Afsendelse og EAN
Vælg **Kundefakturering**.

![Kundefakturering med afsendelse, EAN og betalingsbetingelser](billeder/kundefakturering.webp)

- **Send fakturaer fra FlowAgent:** lad den være slået til, også med Dinero eller e-conomic. Så bliver fakturaen sendt, når du trykker **Godkend og send**, uanset hvem der laver den. Slår du den fra, bliver den kun godkendt, og du skal selv sende den fra regnskabssystemet.
- **EAN:** til offentlige kunder. Det virker kun, når Dinero eller e-conomic er forbundet.
- **Fakturametoder:** vælg, om sager kan være **Fast pris** og **Uden beregning**.
- **Fakturatekst:** den linje, fakturaen får for hver opgave. En fast tekst på alle fakturaer skriver du i **Bundtekst** under **Betaling**.

## Betalingsbetingelser
I starter med **Netto 14 dage**. Vælg **Betalingsbetingelser** for at ændre det. Tryk på stjernen ved den frist, I normalt bruger, eller tryk **Tilføj betalingsbetingelse**.

![Betalingsbetingelser med stjerne ved standarden](billeder/betalingsbetingelser.webp)

Den kan ændres på den enkelte kunde, sag og faktura.
