export const styles = `
:root{
--bg:#eaf6fb;           /* light blue background */
--card:#fff6fa;         /* light pink card */
--ink:#234e52;          /* deep blue-green text */
--muted:#5a7d7c;        /* muted teal */
--khaki:#b3e5fc;        /* light blue accent */
--khaki-2:#ffd1e3;      /* light pink accent */
--accent:#4fc3f7;       /* blue accent */
--accent-2:#ffb6d5;     /* pink accent */
--ring:#cce7e8;         /* subtle border */
--shadow:0 10px 28px rgba(0,0,0,.06);
--radius:16px;
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial}
a{color:var(--accent);text-decoration:underline;text-underline-offset:2px}


.wrap{max-width:960px;margin:0 auto;padding:28px}
header{display:grid;gap:.5rem;justify-items:center;margin:10px 0 24px}
.badge{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;background:linear-gradient(120deg,var(--khaki),var(--khaki-2));box-shadow:var(--shadow)}
.badge span{font-size:28px}
h1{margin:8px 0 0;font-size:clamp(24px,4vw,36px);letter-spacing:.5px}
.sub{color:var(--muted);font-size:clamp(14px,2.2vw,16px)}


.grid{display:grid;grid-template-columns:1fr;gap:18px}
@media (min-width:820px){.grid{grid-template-columns:1fr 1fr}}


.card{background:var(--card);border:1px solid var(--ring);border-radius:var(--radius);box-shadow:var(--shadow);padding:18px;display:grid;gap:14px}
.card h2{margin:0;font-size:20px}
.card p{margin:0;color:var(--muted)}
.price{font-weight:700;color:var(--ink)}


.hero{
background:linear-gradient(140deg, #fffdf8 0%, #f5efdf 50%, #ece6d6 100%);
border:1px solid var(--ring);border-radius:calc(var(--radius) + 8px);box-shadow:var(--shadow);padding:22px;margin-bottom:18px
}


.row{display:flex;gap:10px;flex-wrap:wrap}
.btn{
appearance:none;border:0;border-radius:12px;padding:10px 14px;cursor:pointer;font-weight:600;letter-spacing:.2px;
background:var(--accent);color:#fff;box-shadow:0 6px 14px rgba(0,0,0,.08)
}
.btn:hover{filter:brightness(1.03)}
.btn.outline{background:#fff;border:1px solid var(--accent);color:var(--accent)}
.btn.muted{background:var(--khaki-2)}


.field{display:grid;gap:6px}
.field label{font-size:14px;color:var(--muted)}
.field input{
background:#fff;border:1px solid var(--ring);border-radius:12px;padding:10px 12px;font-size:16px;color:var(--ink)
}


.note{font-size:13px;color:var(--muted)}
.pill{display:inline-block;padding:2px 10px;border-radius:999px;background:#f0ead8;color:#5b5447;font-size:12px}


.product{display:grid;grid-template-columns:100px 1fr;gap:12px;align-items:center}
.product .thumb{aspect-ratio:1.2; width:100%; border-radius:12px;background:#e8e2d2;border:1px dashed #cfc7b1;display:grid;place-items:center;color:#6b624f;font-size:12px}


.progress{height:10px;background:#eee7d5;border-radius:999px;overflow:hidden;border:1px solid var(--ring)}
.bar{height:100%;width:0;background:linear-gradient(90deg,var(--accent),var(--accent-2))}


footer{margin-top:28px;color:var(--muted);text-align:center;font-size:13px}
.center{text-align:center}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
`;

export function RegistryStyles() {
  return <style>{styles}</style>;
}