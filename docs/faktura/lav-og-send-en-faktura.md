---
title: Lav og send en faktura
description: Se fakturaen, som kunden får den, ret den, og send.
picture: billeder/sag-ny-faktura.webp
keywords:
  - Hvordan laver jeg en faktura?
  - Hvordan sender jeg fakturaen til kunden?
  - Kan jeg rette teksten på fakturaen?
  - Kan jeg samle to sager på én faktura?
  - Kan jeg fakturere timer, der ikke er godkendt?
coming:
  - Fakturaen siger til, hvis en vare er spærret, og bruger I tilbud, står de sammen med fakturaerne på sagen
changes:
  - 2026-12-28 | Fakturaen siger til, hvis en vare er spærret, og bruger I tilbud, står de sammen med fakturaerne på sagen
  - 2026-12-27 | Ny side om at lave, rette og sende en faktura
---

Du kan starte to steder:

- [Fra Venter på faktura](#fra-venter-på-faktura)
- [Fra sagen](#fra-sagen)

**Hvem kan:** Roller, der må fakturere.

Er arbejdet færdigt, så sæt sagen til afsluttet, før du laver fakturaen. Fakturaen gør det ikke selv.

## Fra Venter på faktura
Åbn **Økonomi**, og tryk **Fakturér** eller **A conto** ud for sagen. Har du allerede en kladde til den samme kunde, vælger du, om sagen skal med på den eller have sin egen faktura.

![Valget mellem at tilføje til en faktura og lave en ny](billeder/samme-kunde.webp)

Skal flere sager hos samme kunde på én faktura, sætter du hak ved dem og trykker **Fakturér** nederst.

## Fra sagen
Åbn sagen, og tryk **Ny faktura** til højre under **Fakturaer**.

Bruger I tilbud i FlowAgent, hedder boksen **Fakturaer & tilbud**. Står der **Nyt tilbud** på knappen, trykker du på pilen ved siden af og vælger **Ny faktura**.

![Boksen på sagen hos et firma, der bruger tilbud, med knappen Ny faktura](billeder/sag-ny-faktura.webp)

## Ret og send
1. Du ser fakturaen, som kunden får den. Ret direkte i teksten, linjerne, priserne og rabatten. Se efter linjer til 0 kr., for dem advarer FlowAgent ikke om.

   ![Fakturaen, hvor du retter direkte](billeder/fakturaen.webp)

2. Tjek mailadressen under **Sendes til**. En offentlig kunde får den som **EAN**, hvis Dinero eller e-conomic er forbundet. Ellers går den på mail.
3. Vælg **Slutfaktura**, når sagen skal afregnes helt.
4. Tryk **Gennemse**, og læs den igennem. Udfyldte skemaer er lagt ved under **Vedhæftninger** og bliver sendt til kunden. Tryk på krydset ved dem, kunden ikke skal have.
5. Tryk **Godkend og send**. Nu får fakturaen sit nummer og bliver sendt. Den kan ikke rettes bagefter, og timer og materialer på den er låst. Er der en fejl, laver du en kreditnota.

Vil du vente, trykker du **Gem kladde**. Den ligger under fanen **Fakturaer**.

Står der kun **Godkend**, sender I fakturaer fra regnskabssystemet.

## Timer, der ikke er godkendt
De kommer med på fakturaen alligevel. FlowAgent skriver øverst, hvor mange det er, så du kan nå at tjekke dem.

Er sagen **fast pris**, står der én linje med prisen og ingen timer.

## Spærrede varer
Står der fx **1 spærret produkt** øverst, er varen spærret i jeres økonomisystem, efter at den blev skrevet på opgaven. Du kan godt gå videre, men fakturaen kan blive afvist. Tryk **Registreringer** for at se, hvilken vare det er.

## Moms
Priserne på linjerne er uden moms. FlowAgent lægger 25 % til nederst, både for private og firmaer. Er kunden et firma i et andet EU-land, vælger du **EU** under **Momszone** på kunden og skriver momsnummeret. Så bliver fakturaen uden moms.

## Få hjælp til teksten
Tryk på stjernerne ved fakturateksten, og vælg **Nyt udkast fra Allan** eller **Ret stavefejl**. Læs altid forslaget igennem.
