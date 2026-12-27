# Stronghold files

Copy each block exactly. Colors, type and space first, then the parts.

```css
:root,[data-theme="light"]{color-scheme:light;--page:var(--slate-50);--surface:var(--white);--surface-hover:var(--slate-100);--selected:var(--yellow-50);--block:var(--slate-850);--on-block:var(--white);--chosen:var(--slate-850);--line:var(--slate-200);--line-strong:var(--slate-500);--text:var(--slate-925);--text-muted:var(--slate-600);--action:var(--yellow-400);--action-hover:var(--yellow-500);--action-press:var(--yellow-600);--action-line:var(--slate-850);--on-action:var(--slate-925);--link:#2B5878;--focus:var(--slate-850);--danger:var(--red-600);--danger-hover:var(--red-700);--on-danger:var(--white);--danger-text:var(--red-700);--warning-text:var(--orange-700);--success-text:var(--green-700);--danger-soft:#F9E7E6;--warning-soft:#FBE9DC;--success-soft:#E3F1E6;--backdrop:rgba(24,27,30,.6);--white:#FFFFFF;--yellow-50:#FDF3DC;--yellow-200:#F8D084;--yellow-300:#F6C363;--yellow-400:#F2B33D;--yellow-500:#E8A528;--yellow-600:#D99613;--blue-50:#E6EFFA;--blue-200:#A5C8F5;--blue-300:#93BCF1;--blue-500:#2A70CE;--blue-600:#1C67C9;--blue-700:#195CB3;--blue-800:#154E98;--slate-50:#F3F4F4;--slate-100:#E8EAEB;--slate-200:#D5D8DA;--slate-400:#AAB1B7;--slate-500:#727A81;--slate-600:#555D64;--slate-700:#394046;--slate-800:#2E3338;--slate-850:#262C33;--slate-900:#22262A;--slate-925:#1E2328;--slate-950:#181B1E;--green-300:#8FD0A0;--green-700:#28613A;--red-300:#F5ACA7;--red-400:#F08C86;--red-600:#B92C2C;--red-700:#982222;--orange-300:#F2AE80;--orange-700:#8C410B;--shadow-float:0 4px 16px rgba(24,27,30,.16);--shadow-dialog:0 16px 48px rgba(24,27,30,.28)}
[data-theme="dark"]{color-scheme:dark;--page:var(--slate-950);--surface:var(--slate-900);--surface-hover:var(--slate-800);--selected:#3D3420;--block:#E9EBEC;--on-block:var(--slate-925);--chosen:#E9EBEC;--line:var(--slate-700);--line-strong:#8B939A;--text:#EFF0F1;--text-muted:var(--slate-400);--action:var(--yellow-400);--action-hover:var(--yellow-300);--action-press:var(--yellow-200);--action-line:var(--yellow-400);--on-action:var(--slate-925);--link:#9CC6E2;--focus:var(--yellow-200);--danger:var(--red-400);--danger-hover:var(--red-300);--on-danger:var(--slate-925);--danger-text:var(--red-300);--warning-text:var(--orange-300);--success-text:var(--green-300);--danger-soft:#412422;--warning-soft:#412B1C;--success-soft:#20362A;--backdrop:rgba(0,0,0,.7);--shadow-float:0 4px 16px rgba(0,0,0,.5);--shadow-dialog:0 16px 48px rgba(0,0,0,.6)}
[data-theme="blue"]{color-scheme:light;--page:var(--slate-50);--surface:var(--white);--surface-hover:var(--slate-100);--selected:var(--blue-50);--block:var(--slate-850);--on-block:var(--white);--chosen:var(--blue-700);--line:var(--slate-200);--line-strong:var(--slate-500);--text:var(--slate-925);--text-muted:var(--slate-600);--action:var(--blue-600);--action-hover:var(--blue-700);--action-press:var(--blue-800);--action-line:var(--blue-600);--on-action:var(--white);--link:var(--blue-700);--focus:var(--blue-600);--danger:var(--red-600);--danger-hover:var(--red-700);--on-danger:var(--white);--danger-text:var(--red-700);--warning-text:var(--orange-700);--success-text:var(--green-700);--danger-soft:#F9E7E6;--warning-soft:#FBE9DC;--success-soft:#E3F1E6;--backdrop:rgba(24,27,30,.6);--shadow-float:0 4px 16px rgba(24,27,30,.16);--shadow-dialog:0 16px 48px rgba(24,27,30,.28)}
[data-theme="blue-dark"]{color-scheme:dark;--page:var(--slate-950);--surface:var(--slate-900);--surface-hover:var(--slate-800);--selected:#1E3350;--block:#E9EBEC;--on-block:var(--slate-925);--chosen:var(--blue-300);--line:var(--slate-700);--line-strong:#8B939A;--text:#EFF0F1;--text-muted:var(--slate-400);--action:var(--blue-500);--action-hover:var(--blue-600);--action-press:var(--blue-700);--action-line:var(--blue-500);--on-action:var(--white);--link:var(--blue-300);--focus:var(--blue-200);--danger:var(--red-400);--danger-hover:var(--red-300);--on-danger:var(--slate-925);--danger-text:var(--red-300);--warning-text:var(--orange-300);--success-text:var(--green-300);--danger-soft:#412422;--warning-soft:#412B1C;--success-soft:#20362A;--backdrop:rgba(0,0,0,.7);--shadow-float:0 4px 16px rgba(0,0,0,.5);--shadow-dialog:0 16px 48px rgba(0,0,0,.6)}
:root{--type-sm:.875rem;--type-md:1rem;--type-lg:1.25rem;--type-xl:1.5rem;--type-2xl:2rem;--type-3xl:3rem;--space-1:.25rem;--space-2:.5rem;--space-3:.75rem;--space-4:1rem;--space-6:1.5rem;--space-8:2rem;--space-12:3rem;--space-16:4rem;--radius:0;--radius-round:999px;--control:2.75rem;--control-sm:2.25rem;--measure:65ch;--font-sans:"Archivo",system-ui,-apple-system,"Segoe UI",sans-serif;--font-heading:"Archivo Condensed","Arial Narrow","Archivo",system-ui,sans-serif;--font-mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace}
.text-display{font-family:var(--font-heading);font-size:3rem;line-height:3.25rem;font-weight:800;letter-spacing:normal}
.text-title{font-family:var(--font-heading);font-size:2rem;line-height:2.5rem;font-weight:800;letter-spacing:normal}
.text-heading{font-family:var(--font-heading);font-size:1.5rem;line-height:2rem;font-weight:800;letter-spacing:normal}
.text-control{font-family:var(--font-heading);font-size:1rem;line-height:1.5rem;font-weight:700;letter-spacing:.02em}
.text-subheading{font-family:var(--font-sans);font-size:1.25rem;line-height:1.75rem;font-weight:600;letter-spacing:normal}
.text-body{font-family:var(--font-sans);font-size:1rem;line-height:1.5rem;font-weight:400;letter-spacing:normal}
.text-label{font-family:var(--font-sans);font-size:1rem;line-height:1.5rem;font-weight:600;letter-spacing:normal}
.text-small{font-family:var(--font-sans);font-size:.875rem;line-height:1.25rem;font-weight:400;letter-spacing:normal}
*,*::before,*::after{box-sizing:border-box}
body{margin:0;background:var(--page);color:var(--text);font:400 var(--type-md)/1.5 var(--font-sans);-webkit-text-size-adjust:100%}
h1,h2,h3,p,fieldset,legend{margin:0;padding:0;border:0}
button,input,select,textarea{font:inherit;color:inherit;letter-spacing:inherit}
a{color:var(--link);text-underline-offset:.2em}
[hidden]{display:none !important}
:is(.text-display,.text-title,.text-heading,.text-control,.dc-dialog__title,.dc-nav__brand,.dc-button,.dc-tab,.dc-nav__item,.dc-step,.dc-table thead th){font-family:var(--font-heading);text-transform:uppercase;word-spacing:.08em}
:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.dc-icon{width:1.25rem;height:1.25rem;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dc-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.dc-stack{display:flex;flex-direction:column;gap:var(--space-4)}
.dc-row{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-2)}
.dc-button{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-2);min-height:var(--control);padding:0 var(--space-4);border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--text);font-weight:700;letter-spacing:.02em;text-decoration:none;white-space:nowrap;cursor:pointer;transition:background-color 120ms,border-color 120ms}
.dc-button:hover{background:var(--surface-hover)}
.dc-button:active{background:var(--line)}
.dc-button--primary{background:var(--action);border-color:var(--action-line);color:var(--on-action)}
.dc-button--primary:hover{background:var(--action-hover)}
.dc-button--primary:active{background:var(--action-press)}
.dc-button--danger{background:var(--danger);border-color:var(--danger);color:var(--on-danger)}
.dc-button--danger:hover,.dc-button--danger:active{background:var(--danger-hover);border-color:var(--danger-hover)}
.dc-button--quiet{background:none;border-color:transparent;color:var(--link)}
.dc-button--quiet:hover{background:var(--surface-hover)}
.dc-button--small{min-height:var(--control-sm);padding:0 var(--space-3)}
.dc-button--icon{width:var(--control);padding:0}
.dc-button--icon.dc-button--small{width:var(--control-sm)}
.dc-button:disabled{background:var(--surface-hover);border-color:var(--line);color:var(--text-muted);cursor:not-allowed}
.dc-button[aria-busy="true"]{cursor:progress}
.dc-button[aria-busy="true"]::before{content:"";width:1.125rem;height:1.125rem;border:2px solid currentColor;border-right-color:transparent;border-radius:var(--radius-round);animation:dc-spin 800ms linear infinite}
@keyframes dc-spin{to{transform:rotate(1turn)}}
.dc-field{display:flex;flex-direction:column;gap:var(--space-1);max-width:28rem}
.dc-label{font-weight:600}
.dc-optional{font-weight:400;color:var(--text-muted)}
.dc-help{font-size:var(--type-sm);line-height:1.25rem;color:var(--text-muted)}
.dc-error{display:flex;gap:var(--space-1);font-size:var(--type-sm);line-height:1.25rem;font-weight:600;color:var(--danger-text)}
.dc-error .dc-icon{width:1rem;height:1rem;margin-top:.125rem}
.dc-input{width:100%;min-height:var(--control);padding:0 var(--space-3);border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--text)}
textarea.dc-input{padding-block:var(--space-2);min-height:6rem;resize:vertical}
.dc-input::placeholder{color:var(--text-muted);opacity:1}
.dc-input:hover{border-color:var(--text-muted)}
.dc-input:focus-visible{outline-offset:-1px;border-color:var(--focus)}
.dc-input[aria-invalid="true"]{border-color:var(--danger);box-shadow:inset 0 0 0 1px var(--danger)}
.dc-input:disabled{background:var(--surface-hover);border-color:var(--line);color:var(--text-muted);cursor:not-allowed}
.dc-select{position:relative;display:block}
.dc-select .dc-input{appearance:none;padding-right:var(--space-8)}
.dc-select::after{content:"";position:absolute;right:var(--space-3);top:50%;width:1rem;height:1rem;margin-top:-.5rem;background:var(--text-muted);pointer-events:none;mask:var(--dc-chevron) center / contain no-repeat;-webkit-mask:var(--dc-chevron) center / contain no-repeat}
:root{--dc-chevron:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");--dc-check:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E")}
.dc-choice{display:flex;align-items:flex-start;gap:var(--space-3);padding:var(--space-2) 0;cursor:pointer}
.dc-choice .dc-help{display:block}
.dc-choice input{appearance:none;flex:none;display:grid;place-content:center;width:1.25rem;height:1.25rem;margin:.125rem 0 0;border:2px solid var(--line-strong);background:var(--surface);cursor:inherit}
.dc-choice input[type="checkbox"]{border-radius:var(--radius)}
.dc-choice input[type="checkbox"]:checked{background:var(--action);border-color:var(--action-line)}
.dc-choice input[type="checkbox"]:checked::after{content:"";width:.875rem;height:.875rem;background:var(--on-action);mask:var(--dc-check) center / contain no-repeat;-webkit-mask:var(--dc-check) center / contain no-repeat}
.dc-choice input[type="radio"]{border-radius:var(--radius-round)}
.dc-choice input[type="radio"]:checked{border-color:var(--chosen)}
.dc-choice input[type="radio"]:checked::after{content:"";width:.625rem;height:.625rem;border-radius:var(--radius-round);background:var(--chosen)}
.dc-choice input[role="switch"]{display:block;width:2.5rem;height:1.5rem;margin:0;border-radius:var(--radius)}
.dc-choice input[role="switch"]::after,.dc-choice input[role="switch"]:checked::after{content:"";display:block;width:.875rem;height:.875rem;margin:.1875rem;border-radius:var(--radius);background:var(--line-strong);mask:none;-webkit-mask:none;transition:transform 120ms}
.dc-choice input[role="switch"]:checked::after{background:var(--on-action);transform:translateX(1rem)}
.dc-choice:has(input:disabled){color:var(--text-muted);cursor:not-allowed}
.dc-choice input:disabled{border-color:var(--line);background:var(--surface-hover)}
.dc-choice--card{padding:var(--space-4);border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}
.dc-choice--card:has(input:checked){border-color:var(--chosen);box-shadow:inset 0 0 0 1px var(--chosen);background:var(--selected)}
.dc-choice__end{margin-left:auto;font-weight:600}
.dc-card{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);padding:var(--space-6)}
.dc-card__title{font-size:var(--type-lg);line-height:1.75rem;font-weight:600}
.dc-card__actions{display:flex;flex-wrap:wrap;gap:var(--space-2);margin-top:var(--space-6)}
.dc-muted{color:var(--text-muted)}
.dc-table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}
.dc-table{width:100%;border-collapse:collapse}
.dc-table th,.dc-table td{padding:var(--space-3) var(--space-4);text-align:left;vertical-align:middle}
.dc-table thead th{background:var(--surface-hover);font-size:var(--type-sm);line-height:1.25rem;font-weight:700;letter-spacing:.03em;color:var(--text-muted);white-space:nowrap}
.dc-table tbody tr{border-top:1px solid var(--line)}
.dc-table tbody tr:hover{background:var(--surface-hover)}
.dc-table tbody th{font-weight:600}
.dc-table .dc-number{text-align:right;font-variant-numeric:tabular-nums}
.dc-table .dc-end{text-align:right;width:1%}
.dc-badge{display:inline-flex;align-items:center;padding:.0625rem .5rem;border:1px solid transparent;border-radius:var(--radius);background:var(--surface-hover);color:var(--text);font-size:var(--type-sm);line-height:1.25rem;font-weight:600;white-space:nowrap}
.dc-table tbody tr:hover .dc-badge:not([class*="--"]){background:var(--line)}
.dc-badge--success{background:var(--success-soft);color:var(--success-text)}
.dc-badge--warning{background:var(--warning-soft);color:var(--warning-text)}
.dc-badge--danger{background:var(--danger-soft);color:var(--danger-text)}
.dc-message{display:flex;align-items:flex-start;gap:var(--space-3);padding:var(--space-4);border:1px solid transparent;border-radius:var(--radius);background:var(--surface-hover);color:var(--text)}
.dc-message > .dc-icon{margin-top:.125rem}
.dc-message__title{font-weight:600}
.dc-message--success{background:var(--success-soft)}
.dc-message--success > .dc-icon,.dc-message--success .dc-message__title{color:var(--success-text)}
.dc-message--warning{background:var(--warning-soft)}
.dc-message--warning > .dc-icon,.dc-message--warning .dc-message__title{color:var(--warning-text)}
.dc-message--danger{background:var(--danger-soft)}
.dc-message--danger > .dc-icon,.dc-message--danger .dc-message__title{color:var(--danger-text)}
.dc-tabs{display:flex;gap:var(--space-6);overflow-x:auto;border-bottom:1px solid var(--line)}
.dc-tab{min-height:var(--control);padding:0;border:0;border-bottom:3px solid transparent;background:none;color:var(--text-muted);font-weight:700;letter-spacing:.02em;white-space:nowrap;cursor:pointer}
.dc-tab:hover{color:var(--text);border-bottom-color:var(--line-strong)}
.dc-tab[aria-selected="true"]{color:var(--text);border-bottom-color:var(--action-line)}
.dc-tab:focus-visible{outline-offset:-2px;border-radius:var(--radius)}
.dc-steps{display:flex;margin:0;padding:0;list-style:none}
.dc-step{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;gap:var(--space-2);text-align:center;color:var(--text-muted);font-size:var(--type-sm);line-height:1.25rem;font-weight:700;letter-spacing:.02em}
.dc-step::before{content:"";width:1.5rem;height:1.5rem;border:3px solid var(--line-strong);border-radius:var(--radius);background:var(--surface)}
.dc-step:not(:last-child)::after{content:"";position:absolute;top:calc(.75rem - 1.5px);left:calc(50% + .75rem);right:calc(-50% + .75rem);height:3px;background:var(--line-strong)}
.dc-step--done,.dc-step[aria-current="step"]{color:var(--text)}
.dc-step--done::before{border-color:var(--chosen);background:var(--chosen)}
.dc-step--done::after{background:var(--chosen) !important}
.dc-step--done .dc-step__check{position:absolute;top:.25rem;width:1rem;height:1rem;stroke-width:3.5;color:var(--on-block)}
.dc-step[aria-current="step"]::before{border-color:var(--chosen);background:var(--action)}
.dc-dialog{width:min(30rem,calc(100vw - 2rem));padding:var(--space-6);border:0;border-radius:var(--radius);background:var(--surface);color:var(--text);box-shadow:var(--shadow-dialog)}
.dc-dialog::backdrop{background:var(--backdrop)}
.dc-dialog__title{font-size:var(--type-xl);line-height:2rem;font-weight:800;margin-bottom:var(--space-2)}
.dc-dialog__actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--space-2);margin-top:var(--space-6)}
.dc-menu{position:relative;display:inline-block}
.dc-menu > summary{list-style:none}
.dc-menu > summary::-webkit-details-marker{display:none}
.dc-menu__list{position:absolute;z-index:10;right:0;top:calc(100% + var(--space-1));min-width:12rem;padding:var(--space-1);border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);box-shadow:var(--shadow-float)}
.dc-menu__item{display:flex;align-items:center;gap:var(--space-3);width:100%;min-height:var(--control);padding:0 var(--space-3);border:0;border-radius:var(--radius);background:none;color:var(--text);text-align:left;text-decoration:none;cursor:pointer}
.dc-menu__item:hover{background:var(--surface-hover)}
.dc-menu__item--danger{color:var(--danger-text)}
.dc-empty{display:flex;flex-direction:column;align-items:center;gap:var(--space-2);padding:var(--space-12) var(--space-4);text-align:center}
.dc-empty__node{display:grid;place-items:center;width:4rem;height:4rem;margin-bottom:var(--space-2);border:3px solid var(--chosen);border-radius:var(--radius);background:var(--selected);color:var(--chosen)}
.dc-empty__node .dc-icon{width:1.75rem;height:1.75rem}
.dc-empty p{max-width:24rem;color:var(--text-muted)}
.dc-empty .dc-button{margin-top:var(--space-4)}
.dc-nav{display:flex;flex-direction:column;gap:var(--space-1);padding:var(--space-4);background:var(--surface);color:var(--text-muted);box-shadow:inset -1px 0 0 var(--line)}
.dc-nav__brand{padding:var(--space-2) var(--space-3) var(--space-6);font-size:var(--type-lg);font-weight:800;color:var(--text)}
.dc-nav__item{display:flex;align-items:center;gap:var(--space-3);min-height:var(--control);padding:0 var(--space-3);border-radius:var(--radius);color:inherit;font-weight:700;letter-spacing:.02em;text-decoration:none}
.dc-nav__item:hover{background:var(--surface-hover);color:var(--text)}
.dc-nav__item[aria-current="page"]{background:var(--block);color:var(--on-block)}
.dc-app{display:grid;grid-template-columns:15rem minmax(0,1fr);min-height:100vh}
.dc-main{padding:var(--space-8)}
.dc-main__inner{max-width:72rem}
@media (max-width:47.99rem){.dc-app{display:block;padding-bottom:4.5rem}
.dc-main{padding:var(--space-6) var(--space-4)}
.dc-app > .dc-nav{position:fixed;z-index:20;inset:auto 0 0;flex-direction:row;padding:var(--space-2)}
.dc-app > .dc-nav .dc-nav__brand{display:none}
.dc-app > .dc-nav .dc-nav__item{flex:1;flex-direction:column;justify-content:center;gap:0;min-height:3.25rem;padding:0;font-size:var(--type-sm)}
.dc-app > .dc-nav{box-shadow:inset 0 1px 0 var(--line-strong)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition:none !important}
.dc-button[aria-busy="true"]::before{animation:none}}
@media (forced-colors:active){.dc-choice input{appearance:auto}
.dc-choice input::after{display:none !important}
.dc-nav__item[aria-current="page"]{outline:2px solid Highlight;outline-offset:-2px}
.dc-step[aria-current="step"]::before,.dc-step--done::before{forced-color-adjust:none;border-color:CanvasText;background:Highlight}
.dc-tab[aria-selected="true"]{border-bottom-color:Highlight}}
```

```js
(function () {
function selectTab(tab) {
tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]').forEach(function (other) {
var isSelected = other === tab;
var panel = document.getElementById(other.getAttribute('aria-controls'));
other.setAttribute('aria-selected', isSelected);
other.tabIndex = isSelected ? 0 : -1;
if (panel) panel.hidden = !isSelected;
});
tab.focus();
}
function closeMenus(except) {
document.querySelectorAll('.dc-menu[open]').forEach(function (menu) {
if (menu !== except) menu.open = false;
});
}
document.addEventListener('click', function (event) {
var tab = event.target.closest('.dc-tab[role="tab"]');
if (tab) selectTab(tab);
closeMenus(event.target.closest('.dc-menu__item') ? null : event.target.closest('.dc-menu'));
});
document.addEventListener('keydown', function (event) {
var openMenu = event.target.closest('.dc-menu[open]');
if (event.key === 'Escape' && openMenu) {
openMenu.open = false;
openMenu.querySelector('summary').focus();
}
var tab = event.target.closest('.dc-tab[role="tab"]');
var step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
if (!tab || !step) return;
var tabs = Array.from(tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]'));
event.preventDefault();
selectTab(tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length]);
});
window.DevCrew = { selectTab: selectTab, closeMenus: closeMenus };
})();
```
