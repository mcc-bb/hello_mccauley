# Sites migration checklist

Source: `JRmBgJoutK32u5xScCDSfI`. The original export includes three static pages, no CMS collections or records, and no source code layers.

| Page GUID and path | Breakpoint frames | Rebuilt content and behavior |
| --- | --- | --- |
| `0:3` `/` | `60:116` desktop, `132:725` mobile | Source butterfly art and navigation |
| `60:170` `/about-me` | `60:171` desktop, `132:837` mobile | Biography, contact label, and original mail and LinkedIn destinations |
| `60:811` `/my-work` | `60:812` desktop, `132:740` mobile | Source two-column and single-column galleries, artwork and captions, and return-to-top (`118:686`, `132:831`) |

Navigation retains the source home (`5:70`), work (`5:52`), and about (`5:73`) component roles and desktop hover colors. Route links use normal browser navigation, not Sites Smart Animate page transitions. Other hidden gallery projects and alternate video instances remain hidden. No placeholder external URLs or CMS routes were added.

## Blocked media

The export provided no playable video files. The follow-up attachments restored three projects:

| Project | Desktop and mobile nodes | Status |
| --- | --- | --- |
| duck type animation | `148:27`, `149:38` | Restored; the card is now shown on mobile as requested |
| sesamee | `60:848`, `132:754` | Restored |
| the tomato girls | `176:47`, `176:51` | Restored |
| ladybugs dream | `77:29`, `132:774` | Still missing (`489ef578f3d2ad1e42b7045ba1e93d08a1646258`); the slot shows “Video unavailable” |

The export also omitted `7783f53d177add071485cf0604a8c77e8de2c055` and `97f433b0572a4c80b554e16366bc1c84dd94da84`, which occur only in hidden projects.

## Verification scope

Used the archive's resolved layouts, native references, and checksum-verified local media. An independent source-browser render and a live Make browser tab were unavailable, so pixel comparisons, computed-font inspection, and interactive browser checks remain unverified.
