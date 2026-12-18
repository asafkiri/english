import numpy as np,time,subprocess,sys,pathlib,json,re
from transformers import Wav2Vec2ForCTC
import torch
torch.set_num_threads(6)
net=Wav2Vec2ForCTC.from_pretrained('hf',local_files_only=True).eval()
print('ready',flush=True)
ids=sorted([f.stem[4:] for f in pathlib.Path('.').glob('clip*.json')])
for id in ids:
 if pathlib.Path(id+'.npy').exists():continue
 if not pathlib.Path(id+'.mp3').exists():raise FileNotFoundError(id)

 start=time.time()
 buf=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',id+'.mp3','-ar','16000','-f','f32le','-']),np.float32)
 rows=[]
 for i in range(0,len(buf),16000*16):
  l=max(0,i-16000)
  chunk=buf[l:i+16000*17]
  with torch.inference_mode():
   x=torch.tensor(((chunk-chunk.mean())/(chunk.std()+1e-6))[None,:])
   prob=net(x).logits.log_softmax(-1)[0].numpy()
   offset=(i-l)//320
   rows.append(prob[offset:offset+800])
 probs=np.concatenate(rows)
 np.save(id+'.npy',probs)
 print(id,len(buf)/16000,round(time.time()-start,1),flush=True)
