// Public-only settings; malformed input fails closed. Never checks live endpoints.
export const keys=['applicationUrl','evidenceUrl','editorialUrl','reportUrl','appealUrl'];
export function respondentUrl(v){return typeof v==='string'&&v.length<=250&&/^https:\/\/docs\.google\.com\/forms\/d\/(?:e\/)?[A-Za-z0-9_-]{10,200}\/viewform$/.test(v)&&!/[\s]/u.test(v)}
export function intakeOpen(c){return !!c&&typeof c==='object'&&Object.keys(c).length===6&&c.intakeMode==='OPEN'&&keys.every(k=>Object.hasOwn(c,k)&&respondentUrl(c[k]))&&new Set(keys.map(k=>c[k])).size===5}
