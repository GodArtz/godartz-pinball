from pathlib import Path
import shutil,os,subprocess,gzip
root=Path.cwd()
out=root.parent/'physics25'
out.mkdir(exist_ok=True)
for f in (root.parent/'v22').iterdir():
 if f.name in ('obj','src'):shutil.copytree(f,out/f.name,dirs_exist_ok=True)
 elif f.suffix in ('.h','.py'):shutil.copy2(f,out)
os.chdir(out)
def patch(file,a,b):
 p=Path(file)
 s=p.read_text()
 assert a in s,a
 p.write_text(s.replace(a,b))
patch('mods.h','#pragma once','#pragma once\ninline int rules25=4,launch25=0,spread25=10;')
patch('src/pb.cpp','#include "pch.h"','#include "pch.h"\n#include "../mods.h"')
patch('src/pb.cpp','distance = BallToBallCollision','if(rules25&4)distance = BallToBallCollision')
patch('src/maths.cpp','if(power16>1||gravity16>1)', '''if(reboundSpeed>1 && ball->Position.X>-6.68f){
 if(rules25&1){float a=6.283185f*dice16();ball->Direction.X=cosf(a);ball->Direction.Y=sinf(a);}
 if(rules25&2)ball->Speed=3.f+70.f*dice16();
 }
 if(power16>1||gravity16>1)''')
patch('api.h','if(cmd==1){','''if(cmd==25){rules25=a;spread25=b;launch25=0;return 0;}
 if(cmd==26)return t->MultiballCount;
 if(cmd==27){int moved=0;for(auto x:t->BallList){
 if(!x->ActiveFlag||x->CollisionComp||x->HasGroupFlag)continue;
 x->Position={-1.2f+2.4f*dice16(),-3.f+2.f*dice16(),x->Radius};x->CollisionMask=1;
 x->Direction.X=dice16()-.5f;x->Direction.Y=-1;maths::normalize_2d(x->Direction);x->Speed=15;
 x->CollisionFlag=x->EdgeCollisionCount=x->StuckCounter=0;x->LastActiveTime=pb::time_ticks;moved++;}return moved;}
 if(cmd==1){''')
p=Path('frame_api.h')
s=p.read_text()
p.write_text(s[:s.index(' if(count18<2)')]+''' if(count18<2)return;
 if(!t->MultiballCount||t->BallInDrainFlag){armed18=true;launch25=0;return;}
 if(armed18){
 for(auto b:t->BallList)if(b->ActiveFlag&&!b->CollisionComp&&b->Position.X<-6.68f&&b->Speed>3&&b->Direction.Y<0){
 armed18=false;launch25=1;break;}
 return;}
 if(!launch25||launch25>=count18)return;
 for(auto b:t->BallList)if(b->ActiveFlag&&b->Position.X<-6.68f&&b->Position.Y>t->PlungerPosition.Y-1.1f)return;
 auto c=t->AddBall(t->PlungerPosition);if(!c)return;
 c->Direction.X=0;c->Direction.Y=-1;c->Speed=37.f+dice16()*std::min(32.f,spread25*.15f);
 c->LastActiveTime=pb::time_ticks;++launch25;++t->MultiballCount;
 }
 '''+s[s.index('static int tiny'):])
Path('src/winmain.cpp').touch()
os.environ['EM_CACHE']=str(root.parent/'work/emcache')
subprocess.run(['python','build.py'],check=True)
for i,f in enumerate(('core.js','core.wasm')):
 (root/f'block{i}.bin').write_bytes(gzip.compress(Path(f).read_bytes(),mtime=0))

