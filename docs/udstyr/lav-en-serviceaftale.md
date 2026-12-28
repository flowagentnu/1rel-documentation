---
title: Lav en serviceaftale, der kører selv
description: FlowAgent opretter selv opgaverne, når det er tid.
keywords:
  - Hvordan laver jeg en servicekontrakt?
  - Kan FlowAgent selv oprette de årlige eftersyn?
  - Hvordan får jeg flere anlæg på samme service?
  - Hvorfor bliver der ikke oprettet en serviceopgave?
changes:
  - 2026-12-27 | Ny side om at sætte et servicebehov på en sag
---

En serviceaftale er en sag med et **servicebehov**. Behovet fortæller, hvilket udstyr der skal ses til, og hvor tit. Så opretter FlowAgent selv opgaverne.

**Hvem kan:** Roller, der må redigere servicebehov på sager.

## Første gang
**Udstyr** og **Serviceaftale** skal være slået til på sagstypen. På sagen hedder fanerne **Udstyr** og **Service**. De er ikke slået til fra start: se siden [Sæt sagstyper og statusser op](../sager/saet-sagstyper-og-statusser-op.md).

## Lav aftalen
1. Opret en sag til kunden, fx "Servicekontrakt", og sæt den til **Aktiv**.
2. Vælg fanen **Udstyr**, tryk **Tilknyt eksisterende**, og læg det udstyr på, aftalen dækker. Udstyr kan kun ligge på én aktiv sag ad gangen. Vælg så fanen **Service**.

   ![Fanen Service på en sag](billeder/service-paa-sagen.webp)

3. Tryk **Tilføj service behov**.

   ![Nyt service behov med udstyr, interval og tid](billeder/nyt-servicebehov.webp)

4. Vælg, hvilke udstyrstyper der er med. Kun udstyr, der ligger på sagen, tæller. Under filtrene står, hvor meget der passer.
5. Vælg, hvor tit. Brug et af de intervaller, der står på udstyrstypen, fx **Årlig**. Med **Andet** kan udstyret blive ved med at stå som overskredet.
6. Skriv **Tid pr. udstyr**, og vælg **Startdato**.
7. Tryk **Opret**.

Den første opgave kommer kort efter. Der er én åben serviceopgave ad gangen, og når den er afsluttet, opretter FlowAgent den næste. Datoerne følger startdatoen, også når I kommer for tidligt eller for sent. Du skal stadig selv planlægge opgaven på ressourceboardet.

## Stop aftalen
Slet servicebehovet på fanen **Service**, og slet så den åbne opgave. Sletter du kun opgaven, kommer der en ny.

## Hvis der ikke kommer en opgave
- Sagen er stadig **Kladde**. Sæt den til **Aktiv**.
- Udstyret er stadig **Kladde**. Sæt det til **Aktiv**.
- Udstyret ligger ikke på sagen, eller det er arkiveret.
- Udstyrstypen har ikke **Kræver service** slået til.
- Der ligger allerede en åben serviceopgave.
- **Standard opgavetype for service** er tom under **Indstillinger**, **Udstyr** og **Generelt**.
