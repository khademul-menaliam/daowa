# 04 — Stitch Design System & Screen Reference

- **Stitch Project ID:** `4045012522716731090`
- **Resource Name:** `projects/4045012522716731090`
- **Project Title:** `DAOWA Healthcare Ecosystem UI`
- **Design System Name:** `DAOWA — Master UI Design System` (`assets/canvas_node_node_15114693772287905090`)

> **How AI Agents should use StitchMCP:**  
> Before coding any screen in `apps/web`, call `StitchMCP` `get_screen` (with `projectId: "4045012522716731090"` and `screenId`) or `download_file` to inspect the exact HTML and visual layout.

---

## 1. Design Tokens

### Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `primary-teal` / `primary` | `#126B65` | Primary CTA buttons, active nav, clinical badges, brand mark |
| `secondary-mint` / `secondary` | `#20A68A` | Supporting highlights, live consultation indicators |
| `light-mint` / `primary-container` | `#E8F5F1` | Tinted containers, active tab pills, icon wells |
| `dark-navy` / `on-surface` | `#253A47` | Headings, body text, high-emphasis data figures |
| `canvas-bg` / `surface` | `#F5F8F7` | Page background canvas |
| `pure-white` / `surface-container-lowest` | `#FFFFFF` | Cards, modals, tables |
| `border-hairline` / `outline-variant` | `#E4ECE9` | 1px card/table/input borders |
| `muted-text` / `outline` | `#71817E` | Metadata, timestamps (`#56605F` for small text 4.5:1 contrast) |
| `warning` / `warning-container` | `#B45309` / `#FEF3C7` | `Rx Required` badges & alerts |
| `error` / `error-container` | `#BA1A1A` / `#FFEDEA` | `Low Stock` / destructive alerts |

### Typography
- **Headlines & Display Metrics:** `Manrope` (`display-lg` 40/48, `display-lg-mobile` 28/36, `headline-lg` 32/40, `headline-md` 24/32, `headline-sm` 20/28)
- **UI Controls, Body & Tables:** `Inter` (`title-lg` 18/26, `title-md` 16/24, `body-lg` 16/24, `body-md` 14/22, `body-sm` 12/18, `label-lg` 14/20, `label-md` 12/16, `label-sm` 11/16)
- **Bangla Script:** `Hind Siliguri` (`bangla-md` 15/24)
- **Numbers:** Always apply `tabular-nums` on prices (`৳`), dosages, queue numbers, timestamps, and POS totals.

### Radii, Spacing & Motion
- **Radius:** `sm` `6px`, `DEFAULT` `8px` (buttons/inputs), `md` `12px`, `lg` `16px` (cards), `full` `9999px` (badges/pills). **Never** use `24px+` (`rounded-3xl`) on standard cards.
- **Spacing Rhythm:** Strict `4px` / `8px` scale (`4, 8, 16, 24, 32, 48px`).
- **Motion:** `state-change` `100ms ease-out`; `surface-enter` `200ms cubic-bezier(0.2, 0, 0, 1)`; `surface-exit` `150ms cubic-bezier(0.3, 0, 1, 1)`. Honor `prefers-reduced-motion`.

---

## 2. Complete Stitch Screen Inventory (30 Screens)

| Category | Screen Title | Device | Stitch Screen ID |
| :--- | :--- | :--- | :--- |
| **Homepage** | DAOWA Homepage — Desktop | Desktop (`1440x4248`) | `node_1596696491544022806` |
| **Homepage** | DAOWA Homepage — Mobile | Mobile (`390x3341`) | `node_11836190272906900180` |
| **Medicines** | Explore Medicines — Desktop | Desktop (`1440x1578`) | `node_6533182736773632077` |
| **Medicines** | Explore Medicines — Mobile | Mobile (`390x1458`) | `node_9054462546537066615` |
| **Medicines** | Medicine Product Details — Desktop | Desktop (`1440x1273`) | `node_8588731897205839376` |
| **Medicines** | Medicine Product Details — Mobile | Mobile (`390x1324`) | `node_9374050854490854468` |
| **Doctors** | Find a Doctor — Desktop | Desktop (`1440x1498`) | `node_15547387180740598058` |
| **Doctors** | Find a Doctor — Mobile | Mobile (`390x1103`) | `node_1167272689236288638` |
| **Doctors** | Doctor Profile & Booking — Desktop | Desktop (`1440x1350`) | `node_16370171467960980832` |
| **Doctors** | Doctor Profile & Booking — Mobile | Mobile (`390x1297`) | `node_2786540137947781323` |
| **Telehealth** | Live Video Consultation — Desktop | Desktop (`1440x1024`) | `node_5691920388020324937` |
| **Telehealth** | Live Video Consultation — Mobile | Mobile (`390x884`) | `node_4391465670378232024` |
| **Telehealth** | Video Consult — Waiting Room | Desktop (`1440x1024`) | `node_1963793648082138010` |
| **Telehealth** | Video Consult — Device & Camera Test | Desktop (`1440x1024`) | `node_17722413099840603204` |
| **Telehealth** | Video Consult — Reconnection State | Desktop (`1440x1024`) | `node_6978539453296729150` |
| **Telehealth** | Video Consult — Completed | Desktop (`1440x1024`) | `node_14680100402689512173` |
| **Dashboards** | Customer Dashboard — Desktop | Desktop (`1280x1495`) | `node_12037239130651351140` |
| **Dashboards** | Customer Dashboard — Mobile | Mobile (`390x1084`) | `node_14771103963425911178` |
| **Dashboards** | Doctor Dashboard — Desktop | Desktop (`1280x1196`) | `node_4349836986385918998` |
| **Dashboards** | Doctor Dashboard — Mobile | Mobile (`390x952`) | `node_8633139006573952477` |
| **POS** | DAOWA Pharmacy POS — Desktop | Desktop (`1280x1024`) | `node_14162943653913986047` |
| **POS** | DAOWA Pharmacy POS — Tablet | Tablet (`768x1024`) | `node_10455772196391369602` |
| **Dashboards** | Pharmacy Manager Dashboard — Desktop | Desktop (`1280x1265`) | `node_11306669650782592575` |
| **Dashboards** | Pharmacy Manager Dashboard — Mobile | Mobile (`390x884`) | `node_15987341550091105689` |
| **Dashboards** | DAOWA Super Admin Dashboard — Desktop | Desktop (`1280x1235`) | `node_17296303036530156863` |
| **Dashboards** | DAOWA Super Admin Dashboard — Mobile | Mobile (`390x884`) | `node_8085344306903170424` |
| **Auth Portals** | Patient Portal Login & Register | Desktop (`1280x1024`) | `node_9660394350080315527` |
| **Auth Portals** | Doctor Portal Login & Register | Desktop (`1280x1024`) | `node_4306420595539574695` |
| **Auth Portals** | Pharmacy Portal Login & Register | Desktop (`1280x1024`) | `node_11955392060995015339` |
| **Auth Portals** | Admin Portal Login (Restricted) | Desktop (`1280x1024`) | `node_5990755316442224798` |

