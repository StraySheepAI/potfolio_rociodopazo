"""Original instrumental loop: Trama. Soft techno: rhythmic synth plucks, bass and a four-on-the-floor beat.
Standard library only. Usage: python3 scripts/generate-portfolio-soundtrack.py /tmp/rd-trama.wav
"""
from array import array
import math, random, sys, wave
RATE=22050
BEAT=60/116
SIZE=round(64*BEAT*RATE)
left,right=array('f',[0])*SIZE,array('f',[0])*SIZE
rng=random.Random(116)
def note(start,midi,duration,volume,pan=0,bass=False):
    frequency=440*2**((midi-69)/12)
    offset=round(start*RATE)
    l,r=math.sqrt((1-pan)/2),math.sqrt((1+pan)/2)
    for i in range(round(duration*RATE)):
        t=i/RATE
        envelope=(1-math.exp(-t/.014))*math.exp(-t/(duration*.34))*min(1,(duration-t)/.14)
        phase=2*math.pi*frequency*t
        value=(math.sin(phase)+(.13 if bass else .23)*math.sin(2*phase)+(.0 if bass else .09)*math.sin(3*phase))*envelope
        j=(offset+i)%SIZE
        left[j]+=value*volume*l
        right[j]+=value*volume*r

def drum(start,kind,volume):
    duration=.28 if kind=='kick' else .14 if kind=='snare' else .045
    offset=round(start*RATE)
    previous=phase=0
    for i in range(round(duration*RATE)):
        t=i/RATE
        if kind=='kick':
            phase+=2*math.pi*(43+58*math.exp(-t*36))/RATE
            value=math.sin(phase)*math.exp(-t*19)*min(1,t/.003)
        else:
            noise=rng.uniform(-1,1)
            if kind=='snare':
                previous=.72*previous+.28*noise
                value=previous*math.exp(-t*35)+.12*math.sin(2*math.pi*180*t)*math.exp(-t*45)
            else:
                value=(noise-previous)*math.exp(-t*125)
                previous=noise
        j=(offset+i)%SIZE
        left[j]+=value*volume*.68
        right[j]+=value*volume*.72

# Fm9, Dbmaj9, Abmaj9, Ebadd9; 16 bars at 116 BPM.
chords=[(41,[56,60,63,67]),(37,[53,56,60,63]),(44,[55,58,60,63]),(39,[55,58,65,67])]
for bar in range(16):
    root,keys=chords[(bar//2)%4]
    origin=bar*4*BEAT
    for step,strength in [(.5,.8),(2.25,.55),(3.5,.5)]:
        for index,key in enumerate(keys):note(origin+step*BEAT+index*.012,key,.65*BEAT,.058*strength,(index-1.5)*.3)
    for step,pitch in [(.5,root),(1.5,root),(2.5,root),(3.5,root+7)]:note(origin+step*BEAT,pitch,.4*BEAT,.14,bass=True)
    for step in [0,1,2,3]:drum(origin+step*BEAT,'kick',.20)
    for step in [1,3]:drum(origin+step*BEAT+.012,'snare',.055)
    for step in range(8):drum(origin+(step*.5+(.045 if step%2 else 0))*BEAT,'hat',.015 if step%2==0 else .032)
    if bar%2:
        for step,index in [(1.5,2),(2.25,1),(3.5,0)]:note(origin+step*BEAT,keys[index]+12,.9*BEAT,.019,-.4 if index%2 else .4)
# Circular echoes preserve the tail across the loop boundary.
for channel in [left,right]:
    dry=array('f',channel)
    for delay,volume in [(int(.21*RATE),.12),(int(.43*RATE),.085),(int(.79*RATE),.045)]:
        smoothed=0
        for i in range(SIZE):
            smoothed=.62*smoothed+.38*dry[(i-delay)%SIZE]
            channel[i]+=smoothed*volume
peak=max(max(abs(x) for x in left),max(abs(x) for x in right))
output=array('h')
for l,r in zip(left,right):output.extend((round(math.tanh(l/peak*1.15)*24500),round(math.tanh(r/peak*1.15)*24500)))
with wave.open(sys.argv[1],'wb') as file:
    file.setnchannels(2);file.setsampwidth(2);file.setframerate(RATE);file.writeframes(output.tobytes())
print(f'Trama: {SIZE/RATE:.2f}s · original score · stereo')
