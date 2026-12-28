# Job Order Tracker

Isang web app para sa **staff ng pagawaan ng gadget**. Dito itinatala ang bawat gadget na ipinapaayos, kung kanino ito, ano ang sira, at kung nasaan na ang paggawa.

Gawa ito gamit ang **React** at **Vite** bilang practice project na pang-portfolio.

## Bakit ginawa

Kapag sa papel o sa isip lang nakalista ang mga ipinapaayos, madaling malimutan kung alin ang hindi pa nagagalaw, alin ang ginagawa na, at alin ang tapos na. Inilalagay ng app na ito ang lahat ng job order sa iisang table.

## Mga kayang gawin

- **Tingnan ang lahat ng job order** sa isang table.
- **Magdagdag ng job order** gamit ang form sa loob ng modal (maliit na window). Kailangang punan ang lahat ng field bago mapindot ang **Save**.
- **Palitan ang status** ng isang job gamit ang dropdown sa mismong row.
- **Magbura ng job**, na may tanong muna kung sigurado ka para maiwasan ang maling pindot.

## Laman ng isang job order

| Field | Paliwanag |
|---|---|
| `id` | Natatanging pagkakakilanlan ng job, awtomatikong ginagawa |
| `customerName` | Pangalan ng customer |
| `contact` | Numero o email ng customer |
| `address` | Tirahan ng customer |
| `gadget` | Gadget na ipinapaayos |
| `issue` | Sira o problema |
| `status` | `pending`, `in-progress`, o `done` |

Ang bagong job ay laging nagsisimula sa `pending`.

## Paano patakbuhin

Kailangan mo ng **Node.js** at **Git** sa computer mo.

```bash
git clone <URL-ng-repo-mo>
cd <pangalan-ng-folder>
npm install
npm run dev
```

Buksan sa browser ang address na ipapakita sa terminal (karaniwang `http://localhost:5173`).

## Paano gamitin

1. Pindutin ang **Add Job**.
2. Punan ang pangalan, contact, address, gadget, at sira.
3. Pindutin ang **Save**. Lalabas ang bagong job sa table.
4. Kapag may pagbabago sa paggawa, piliin ang bagong status sa dropdown.
5. Para magbura, pindutin ang **Delete**, tapos **Confirm**. Pindutin ang **Cancel** kung ayaw ituloy.

## Paano ito gumagana

Nasa iisang lugar ang listahan ng mga job. Ang mga pagbabago ay dumadaan sa isang **reducer** (function na nagpapasya kung paano babaguhin ang listahan).

```
Ginawa ng staff → dispatch → jobReducer → bagong listahan → table
```

| Action | Kailan ginagamit |
|---|---|
| `added` | Nag-save ng bagong job |
| `status_changed` | Pumili ng ibang status |
| `removed` | Kinumpirma ang pagbura |

### Mga ginamit sa React

- **`useState`**: para sa laman ng form at kung bukas ba ang modal.
- **`useReducer`**: para sa listahan ng mga job.
- **Context**: dalawa, isa para sa listahan at isa para sa `dispatch`, para hindi na ipasa nang paisa-isa sa mga component.
- **Custom hooks**: nasa hiwalay na file para malinis ang pagkuha sa context.

### Mga pangunahing component

| Component | Trabaho |
|---|---|
| `JobPage` | Ang pangunahing page at ang Add Job modal |
| `JobTable` | Ang table ng mga job |
| `JobRow` | Isang row, kasama ang dropdown ng status at Delete |
| `JobForm` | Form sa pagdagdag ng job |
| `EmptyState` | Ipinapakita kapag walang job |
| `Modal` | Magagamit muli na window |
| `Button` | Magagamit muli na button |
| `FormField` | Magagamit muli na label at input |

## Mga limitasyon (v1)

- **Hindi nase-save ang data.** Pag ni-refresh ang page, babalik sa panimulang mock data.
- Walang backend o database.
- Walang login.
- Hindi pa mae-edit ang detalye ng job, status pa lang.
- Wala pang search o filter.
- Simple pa ang itsura.

Imbento lang ang mga pangalan at detalye sa mock data.

## Mga plano sa susunod

- Maayos na design
- Pag-save ng data para hindi mawala sa refresh
- Pag-edit ng detalye ng job
- Search at filter ayon sa status
- Backend at database