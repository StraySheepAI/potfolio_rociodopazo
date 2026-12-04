"""Destello: original melodic electronic loop, 120 BPM. No samples or sustained drones.
python3 scripts/generate-destello.py /tmp/rd-destello.wav
"""
from array import array
import math,random,sys,wave
RATE=32000
BPM=120
BEAT=60/BPM
SIZE=round(128*BEAT*RATE)
left,right=array('f',[0])*SIZE,array('f',[0])*SIZE
rng=random.Random(20261204)
def add(start,midi,duration,volume,pan=0,kind='pluck'):
 frequency=440*2**((midi-69)/12);offset=round(start*RATE)
 l,r=math.sqrt((1-pan)/2),math.sqrt((1+pan)/2)
 for i in range(round(duration*RATE)):
  t=i/RATE;phase=2*math.pi*frequency*t
  decay=.085 if kind=='bass' else .13 if kind=='chord' else .22
  envelope=(1-math.exp(-t/.004))*math.exp(-t/decay)*min(1,(duration-t)/.04)
  value=math.sin(phase+.45*math.exp(-t*25)*math.sin(2*phase))
  if kind!='bass':value+=.18*math.sin(2*phase)*math.exp(-t*16)+.07*math.sin(3*phase)*math.exp(-t*25)
  j=(offset+i)%SIZE;left[j]+=value*envelope*volume*l;right[j]+=value*envelope*volume*r

def drum(start,kind,volume,pan=0):
 duration=.32 if kind=='kick' else .12 if kind=='clap' else .035
 offset=round(start*RATE);phase=previous=0;l,r=math.sqrt((1-pan)/2),math.sqrt((1+pan)/2)
 for i in range(round(duration*RATE)):
  t=i/RATE
  if kind=='kick':
   phase+=2*math.pi*(46+78*math.exp(-t*55))/RATE;value=math.sin(phase)*math.exp(-t*19)*(1-math.exp(-t*700))
  else:
   noise=rng.uniform(-1,1)
   if kind=='clap':
    previous=.5*previous+.5*noise;value=previous*math.exp(-t*48)*(1+.4*math.sin(t*180))
   else:value=(noise-previous)*math.exp(-t*170);previous=noise
  j=(offset+i)%SIZE;left[j]+=value*volume*l;right[j]+=value*volume*r

# Dm9 / Bbmaj9 / Fmaj9 / Cadd9. A two-part, syncopated melody develops across 32 bars.
chords=[(38,[53,57,60,64]),(34,[53,57,60,62]),(41,[53,57,60,64]),(36,[52,55,60,62])]
melody=[[(.5,74),(1.25,77),(2.5,81),(3.25,79)],[(.25,77),(1.5,76),(2.5,74)],[(.5,74),(1.25,77),(2.5,79),(3.25,77)],[(.5,72),(1.5,74),(3,77)],[(.5,72),(1.25,76),(2.5,77),(3.25,81)],[(.5,79),(1.5,77),(2.75,76)],[(.5,76),(1.25,79),(2.5,74),(3.25,72)],[(.5,74),(2,76),(3.25,72)]]
for bar in range(32):
 root,keys=chords[(bar//2)%4];origin=bar*4*BEAT;breakdown=bar in (15,31)
 for step in ([0,2] if breakdown else [0,1,2,3]):drum(origin+step*BEAT,'kick',.28)
 for step in [1,3]:drum(origin+step*BEAT+.008,'clap',.052,-.08)
 for step in range(8):drum(origin+(step*.5+(.025 if step%2 else 0))*BEAT,'hat',.016 if step%2==0 else .033,(-1 if step%2 else 1)*.25)
 if bar%4==3:drum(origin+3.75*BEAT,'hat',.024,.4)
 for step,pitch in [(.5,root),(1.5,root),(2.5,root+12),(3.5,root+7)]:add(origin+step*BEAT,pitch,.28,.18,kind='bass')
 for step in [.75,2.25]:
  for i,pitch in enumerate(keys):add(origin+step*BEAT+i*.008,pitch,.24,.047,(i-1.5)*.38,'chord')
 for step,pitch in melody[bar%8]:
  add(origin+step*BEAT,pitch,.42,.10 if bar<16 else .105,(-.22 if bar%2 else .22))
  if bar>=16 and step==2.5:add(origin+(step+.75)*BEAT,pitch+12,.21,.022,-.4)
# Quiet circular ping-pong echoes, all transient; no oscillator continues between notes.
originals=[array('f',left),array('f',right)]
for c,channel in enumerate([left,right]):
 for delay,gain in [(.375,.19),(.75,.09),(1.125,.035)]:
  d=round(delay*RATE)
  for i in range(SIZE):channel[i]+=originals[1-c][(i-d)%SIZE]*gain
peak=max(max(abs(x) for x in left),max(abs(x) for x in right));pcm=array('h')
for i,(l,r) in enumerate(zip(left,right)):
 edge=min(1,i/192,(SIZE-1-i)/192)
 pcm.extend((round(l/peak*.86*32767*edge),round(r/peak*.86*32767*edge)))
with wave.open(sys.argv[1],'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(RATE);f.writeframes(pcm.tobytes())
print(f'Destello · original · {SIZE/RATE:.1f}s · {BPM} BPM · stereo · peak -1.3 dBFS')
