"""Run in the private build directory after prepare.py. No credential or external calls.
For each clip n-i.mp3 provide n-i.npy [frames,31] log probabilities at 50 fps
from imvladikon/wav2vec2-large-xlsr-53-hebrew and hf/vocab.json.
Forced monotonic character alignment. Entire decodes are retained, never cut at words."""
import numpy as np, itertools, subprocess as sp, io, json, re, sys, pathlib
P=pathlib.Path
root=P(__file__).resolve().parents[2]
vocab=json.loads(P('hf/vocab.json').read_text())
inv={i:x for x,i in vocab.items()}
def read(f):return json.loads(P(f).read_text())
def clean(w): return re.sub('[^א-ת]','',w)
def align(clip,speech):
 x=np.load(clip+'.npy')
 blank=vocab['[PAD]']
 words=[clean(w) for w in speech.split()]
 assert all(words)
 seq='|'.join(words)
 code=np.full(2*len(seq)+1,blank,dtype=int)
 code[1::2]=[vocab[c] for c in seq]
 costs=np.full(len(code),-1e8,dtype='f')
 costs[0]=0
 origins=np.empty((len(x),len(code)),dtype='uint8')
 permitted=np.r_[False,False,(code[2:]!=blank)&(code[2:]!=code[:-2])]
 for i,p in enumerate(x):
  move=np.roll(costs,1);move[0]=-1e8
  skip=np.where(permitted,np.roll(costs,2),-1e8)
  origins[i]=(move>costs).astype('uint8')
  best=np.maximum(costs,move)
  origins[i,skip>best]=2
  costs=np.maximum(skip,best)+np.maximum(-13,p[code])
 k=len(code)-1-int(costs[-2]>costs[-1]); route=np.empty(len(x),dtype=int)
 for i in reversed(range(len(x))):
  route[i]=k;k-=int(origins[i,k])
 begin=np.searchsorted(route,np.arange(1,len(code),2))
 end=np.searchsorted(route,np.arange(2,len(code),2))
 times=[]; offset=0
 for w in words:
  times.append([begin[offset]*.02,end[offset+len(w)-1]*.02])
  offset+=len(w)+1
 heard=''.join(inv[c] for c,g in itertools.groupby(x.argmax(1)) if c!=blank).replace('|',' ')
 P(clip+'.heard').write_text(heard)
 print(clip,round(len(x)/50,1),round(times[0][0],2),round(len(x)/50-times[-1][1],2),'longest',round(max(b-a for a,b in times),2),flush=True)
 return times
def build(n):
 rows=read(f'{n}.json')
 track=io.BytesIO()
 for f in sorted(P('.').glob(f'clip{n}-*.json')):
  c=read(f); name=f.stem[4:];times=align(name,c['prompt'])
  off=track.tell()/88200
  track.write(sp.check_output(['ffmpeg','-v','error','-i',name+'.mp3','-ar','44100','-ac','1','-f','s16le','-']))
  track.write(bytes(2*19000))
  pos=0
  for j in c['steps']:
   r=rows[j];r['w']=[]
   for part in r.pop('say'):
    k=len(part.split())
    r['w'].append([round(t[0]+off,2) for t in times[pos:pos+k]])
    pos+=k
   r['last']=round(times[pos-1][1]+off,2)
  assert pos==len(times)
 # Pause in the quiet interval, with a longer hold on an exam answer.
 raw=track.getvalue();track=io.BytesIO();last=0;added=0
 sound=np.frombuffer(raw,'<i2')
 for j,r in enumerate(rows):
  if not j:r['at']=0;continue
  prev=rows[j-1]
  left=prev['last']-added;right=r['w'][0][0]
  mid=int((left+right)*22050)
  span=max(0,int((right-left-.15)*16000))
  pos=min(range(mid-span,mid+span+1,220),key=lambda i:np.mean(np.abs(sound[i-490:i+490].astype(float)))+.0005*abs(i-mid))
  gap=2.4 if r['p']!=prev['p'] else .82
  if right-left<.21:print('inspect gap',n,j,round(right-left,3));gap=0
  track.write(raw[last:pos*2]);track.write(bytes(round(gap*44100)*2));last=pos*2
  added+=gap;r['at']=round(pos/44100+added-min(gap*.25,.35),2)
  r['last']=round(r['last']+added,2)
  r['w']=[[round(x+added,2) for x in g] for g in r['w']]
  assert prev['at']<r['at']<r['w'][0][0]
 track.write(raw[last:]);track.write(bytes(2*88200))
 key='2026-spring-a-'+str(n)
 duration=round(track.tell()/88200,3)
 obj=dict(id=key,duration=duration,rows=rows)
 (root/'content/narrated'/f'{key}.json').write_text(json.dumps(obj,ensure_ascii=False,indent=1)+'\n')
 dest=root/'audio/exams'/f'{key}.m4a'
 sp.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','44100','-ac','1','-i','-','-map_metadata','-1','-c:a','aac','-b:a','64k','-movflags','+faststart',str(dest)],input=track.getvalue(),check=True)
 print(key,duration,flush=True)
for n in sys.argv[1:]:build(int(n))
# Optionally prefer trustworthy provider word marks after checking them against the local alignment.
for n in map(int,sys.argv[1:]):
 path=root/'content/narrated'/f'2026-spring-a-{n}.json'
 j=read(path)
 for f in sorted(P('.').glob(f'{n}-*.timing')):
  words=read(f);steps=read(f'clip{f.stem}.json')['steps']
  r=j['rows'];offset=r[steps[0]]['w'][0][0]-.08
  k=0
  if sum(len(w) for i in steps for w in r[i]['w'])!=len(words): continue
  for ii,i in enumerate(steps):
   if ii: offset+=.82 if r[i-1]['p']==r[i]['p'] else 2.4
   for w in r[i]['w']:
    for m in range(len(w)):
     v=round(words[k]['start']+offset,2)
     if abs(v-w[m])<.15 and (not m or v>w[m-1]) and (m+1==len(w) or v<w[m+1]) and words[k]['start']<words[k]['end']:
      w[m]=v
     k+=1
 path.write_text(json.dumps(j,ensure_ascii=False,indent=1)+'\n')
