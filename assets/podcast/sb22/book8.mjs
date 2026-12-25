export function register(link){
 const id='2022-summer-b-8',r=String.raw;
 link(id,'assume star convert nominal',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'הקשר חל במערכת מתחים סימטרית. המגע כאן בין מופע לאדמה והנחנו מתח מופעי נקוב של 230 וולט.');
 link(id,'current z model ohm body neglect enter divide milli result',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'נשתמש ביחס הימני. במודל ההתנגדותי הפשוט נציב במקום העכבה את התנגדות הגוף המזערית. זהו אומדן לפני הניתוק.');
}
