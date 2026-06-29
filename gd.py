import struct,os
def d(p):
 with open(p,'rb') as f:
  fs=os.path.getsize(p);pos=0
  while pos<fs:
   f.seek(pos);b=f.read(8)
   if len(b)<8:break
   sz=struct.unpack('>I',b[:4])[0];bt=b[4:8].decode('latin-1','replace')
   if sz==0:break
   if bt=='moov':
    cp=pos+8;end=pos+sz
    while cp<end:
     f.seek(cp);b2=f.read(8)
     if len(b2)<8:break
     s2=struct.unpack('>I',b2[:4])[0];t2=b2[4:8].decode('latin-1','replace')
     if t2=='mvhd':
      f.seek(cp+8);ver=struct.unpack('B',f.read(1))[0];f.read(3)
      if ver==1:f.read(16);ts=struct.unpack('>I',f.read(4))[0];du=struct.unpack('>Q',f.read(8))[0]
      else:f.read(8);ts=struct.unpack('>I',f.read(4))[0];du=struct.unpack('>I',f.read(4))[0]
      return du/ts
     cp+=s2 if s2>0 else 1
   pos+=sz if sz>0 else 1
p='c:/Users/Pctec/Downloads/miraf-app/video/Video5.mp4'
print(f'Video5.mp4: {os.path.getsize(p)/1e6:.2f}MB, {d(p):.3f}s')
