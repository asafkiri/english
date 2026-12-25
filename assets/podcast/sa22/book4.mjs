// Diagram 4 asks for identification and explanations only. The booklet key is
// the legend of the neutral regimes, not a protection setting or a calculation.
export function register(link){
 const key=(ids,tex,note)=>link('2022-summer-a-4',ids,22,tex,note);
 key('regime choices neutralReview',String.raw`\begin{gathered}Z=0\\Z=R\\Z=X_L\end{gathered}`,'בנוסחאון שלושה סימונים לעכבה שבין נקודת האפס לאדמה. לפי הסדר, הארקה ישירה, דרך נגד או דרך סליל כיבוי. באיור הבחינה השיטה אינה נתונה.');
 key('coil cancel residual',String.raw`I_L=I_{CK}`,'בעמוד 22 זה תנאי לקיזוז מלא של הרכיב הקיבולי במודל האידאלי. זרם פעיל שיורי או אי־דיוק בכיוון הסליל עשויים להשאיר זרם תקלה.');
}
