export function istDay(date:string){if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return null;const start=new Date(date+"T00:00:00+05:30");if(!Number.isFinite(start.getTime())||new Date(start.getTime()+19800000).toISOString().slice(0,10)!==date)return null;return {start,end:new Date(start.getTime()+86400000)}}
export function istDate(now:Date){return new Date(now.getTime()+19800000).toISOString().slice(0,10)}
export function weekDates(date:string){const d=istDay(date);if(!d)return [];return Array.from({length:7},(_,i)=>istDate(new Date(d.start.getTime()+86400000*i)))}
