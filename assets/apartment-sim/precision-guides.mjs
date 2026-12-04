// Two exercises in choosing a specific reference, with another plausible target in sight.
export function precisionGuides({builder, line, rectangle, view}) {
  return [{
    id:'trim-one', name:'Trim', he:'עצירה בגבול שבחרנו', group:'modify',
    icon:'tool-trim', keys:'TR', path:'Home › Modify', aliases:['חיתוך עד קו נבחר','קיצור מחיצה','Cutting edges'],
    does:'שני קווים חוצים את המחיצה. איך מקצרים אותה עד הקו הרחוק גם כשהקו הקרוב נמצא בדרך?',
    steps:[
      [null,'לוחצים על Trim. שני הקווים האופקיים הם פני המחיצה. רוצים לקצר את שניהם עד הקו האנכי השמאלי.'],
      ['cuTting edges','בוחרים Cutting edges או מקלידים T ואז Enter. אם התוכנה כבר מבקשת גבולות, ממשיכים לבחירה.'],
      ['Select cutting edges','לוחצים רק על האנכי השמאלי ומאשרים ב־Enter.'],
      ['Select object to trim','לוחצים בקצה הימני הבולט של כל אחד משני הקווים האופקיים. שניהם מתקצרים עד האנכי השמאלי. מסיימים ב־Enter.']
    ],
    tips:['בחירה ידנית מועילה כשיש כמה חציות בדרך. גם אחרי החיתוך הקו שלא נבחר כגבול נשאר בשרטוט.'],
    trouble:['החיתוך נעצר כבר בקו הימני? בדקו אם עבדתם במצב Quick עם כל הגבולות, או שסימנתם גם את הקו הימני.'],
    practice:'שרטטו שני קווים אופקיים ושני אנכיים שחוצים אותם. בחרו רק את האנכי השמאלי כגבול. חתכו מימין ובדקו ששני הקווים מסתיימים בשמאלי.',
    lessons:[['technical-drawing/3/plan','שיעור 3 · חיבור מחיצה לקיר'],['technical-drawing/3/use-trim','שיעור 3 · בחירת גבולות']],
    make() {
      const r=builder('Trim · עצירה בגבול שבחרנו','trim-one',view(150,80,360));
      r.put(line([160,5],[160,155]),'left');
      r.put(line([205,5],[205,155]),'right');
      for(const y of [100,60])r.put(line([0,y],[300,y]),'face'+y);
      r.frame('איזה קו יעצור את החיתוך?', 'מקצרים את המחיצה כך שתסתיים בקו האנכי השמאלי. שני הקווים האופקיים בולטים ימינה מעבר לשני האנכיים.');
      r.pick('Trim','Modify','נבחר גבול אחד לשני החיתוכים.','Select object to trim or [cuTting edges]:');
      r.type('T','מקלידים T','כך בוחרים Cutting edges במצב Quick. אם כבר מבקשים גבולות, ממשיכים ישר לבחירה.',()=>{
        r.state.prompt='Select cutting edges … Select objects:';
        return {title:'לוחצים Enter',note:'עכשיו התוכנה מחכה לבחירת גבול.'};
      });
      r.click([160,134],'בוחרים רק את הקו האנכי השמאלי','זה הקו שאמור לעצור את שני החיתוכים.',{selected:['left']});
      r.state.prompt='Select object to trim:';
      r.frame('מאשרים ב־Enter','האנכי הימני נשאר בשרטוט, אבל הוא לא נבחר כגבול.',{keys:'Enter',selected:['left']});
      for(const y of [100,60]){
        r.put(line([0,y],[160,y]),'face'+y);
        r.click([262,y],y===100?'לוחצים בקצה הימני של הקו העליון':'חוזרים על הפעולה בקו התחתון',
          'הכתום מראה את כל הקטע שיורד, גם בין שני הקווים האנכיים.',{selected:['left'],cut:line([160,y],[300,y])});
      }
      r.end('Enter','מסיימים ובודקים','שני פני המחיצה מגיעים עד הגבול שבחרנו. הקו האנכי הימני נשאר שלם.');
      return r;
    }
  },{
    id:'move-snap', name:'Move', he:'הצבת פינה על נקודה קיימת', group:'modify',
    icon:'cad-move', keys:'M', path:'Home › Modify', aliases:['נקודת בסיס','הזזה עם העכבר','Base Point'],
    does:'מזיזים מלבן כך שהפינה שלו תיפול בדיוק על קצה של קו קיים. אין צורך לדעת כמה רחוק להזיז אותו.',
    steps:[
      ['Select objects:', 'מפעילים Move, בוחרים את המלבן ולוחצים Enter.'],
      ['Specify base point:', 'מצביעים על הפינה השמאלית התחתונה. כשמופיע ריבוע ההצמדה לוחצים. זו הנקודה שאנחנו מחזיקים.'],
      ['Specify second point:', 'מצביעים על הקצה הימני של הקו ומחכים שוב לסימן Endpoint. לוחצים פעם אחת והפעולה מסתיימת.']
    ],
    tips:['בוחרים כנקודת בסיס את החלק שאמור לפגוש את היעד. בדלת זו יכולה להיות נקודת הציר.'],
    trouble:['הפינה נשארה ליד הקו עם רווח קטן? בדקו ש־Object Snap פועל וש־Endpoint מסומן. המתינו לריבוע לפני הלחיצה.'],
    practice:'שרטטו מלבן וקו נפרד. העבירו הפעם את הפינה הימנית העליונה לקצה השמאלי של הקו. הגדילו את המפגש ובדקו שהפינה נוגעת בקצה.',
    lessons:[['technical-drawing/1/move-copy','שיעור 1 · נקודת אחיזה'],['technical-drawing/3/use-move','שיעור 3 · הזזת דלת']],
    make(){
      const r=builder('Move · הצבת פינה על נקודה קיימת','move-snap',view(150,72,360));
      const start=[10,10],end=[210,80],placed=rectangle(end,[290,135]);
      r.put(rectangle(start,[90,65]),'box');
      r.put(line([125,80],end),'target');
      r.frame('מחברים פינה לקצה של קו','נזיז את המלבן אל הקו. ודאו ש־Object Snap פעיל וש־Endpoint מסומן.');
      r.pick('Move','Modify','מתחילים בבחירת מה שיזוז.','Select objects:');
      r.click([50,65],'בוחרים את המלבן','לוחצים על צלע. כל המלבן מודגש.',{selected:['box']});
      r.state.prompt='Specify base point:';
      r.frame('מאשרים ב־Enter','עכשיו בוחרים באיזו פינה להחזיק את המלבן.',{keys:'Enter',selected:['box']});
      r.state.prompt='Specify second point:';
      r.click(start,'לוחצים על הפינה השמאלית התחתונה','מחכים לריבוע הירוק של Endpoint. הפינה הזאת תגיע אל היעד.',{selected:['box'],snap:true});
      r.frame('מכוונים לקצה הימני של הקו','מזיזים את העכבר עד שרואים את ריבוע ההצמדה בקצה. הקו המקווקו מראה לאן המלבן יעבור.',{point:end,mouse:'move',snap:true,preview:[placed]});
      r.put(placed,'box');
      r.state.prompt='Command:';
      r.click(end,'לוחצים פעם אחת','הפינה יושבת על הקצה הימני. המלבן עבר בשלמותו והפקודה הסתיימה.',{snap:true,recent:['box'],motion:{type:'move',from:start,to:end}});
      return r;
    }
  }];
}
