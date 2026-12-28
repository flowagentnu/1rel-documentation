---
title: Send timer til løn
description: Hent de godkendte timer i en fil til lønsystemet.
keywords:
  - Hvordan får jeg timerne over i lønsystemet?
  - Kan jeg hente timerne som en fil?
  - Hvad sker der, når jeg eksporterer?
  - Kan jeg fortryde en løneksport?
  - Kommer ferie og sygdom med?
changes:
  - 2026-12-27 | Ny side om at eksportere en lønperiode
---

Når lønperioden er slut, og timerne er godkendt, henter du dem i en fil til lønsystemet.

**Hvem kan:** Roller, der må eksportere løn.

1. Åbn **Tidsregistrering**, og vælg fanen **Løneksport**.
2. Vælg teams eller medarbejdere.

   ![Løneksport med filtre og forhåndsvisning](billeder/loeneksport.webp)

3. Tryk **Forrige lønperiode**. Tjek, at datoerne passer.
4. Lad **Kun godkendte** og **Medtag fravær** være slået til. Slår du fravær fra, kommer der en fejl, og du får ingen fil.
5. Se på **Forhåndsvisning**. Er **godkendelsesgrad** under 100 %, mangler der timer, som ikke er godkendt.
6. Tryk **Download fil**, og vælg format: **CSV** eller **Shine Salary import format**.
7. Læs teksten, og tryk **Eksportér**.

   ![Advarslen om, at timerne bliver låst](billeder/eksport-bekraeft.webp)

**Det kan ikke fortrydes.** Timerne bliver låst og kan ikke rettes, godkendes om eller slettes. Tjek derfor tallene først. Har du glemt at godkende noget, godkender du det og laver en ny eksport af samme periode. Kun det, der ikke er sendt før, kommer med.

## Første gang med Shine
FlowAgent spørger, hvad jeres timetyper og fraværstyper hedder i Shine. Det husker den. Skriv også **Medarbejder-ID** på hver medarbejder under **HR**.

## Udlæg
I Shine-filen kommer godkendte udlæg med, og de står bagefter som udbetalt. **Tjek arket Udlæg, før du indlæser filen.** Kvitteringer betalt med firmakort kommer også med, og dem skal medarbejderen ikke have penge for.

I **CSV** er udlæg ikke med: find dem under **Økonomi** og **Bilagshåndtering**, hvor de er mærket **Udlæg**. I filen står ferie og sygdom begge som **Fravær**.

## Hvis Download fil er grå
Der er ingen timer i det, du har valgt. Tjek datoerne og **Kun godkendte**.

## Find en gammel fil
Den ligger under **Tidligere eksporter** på samme side.
