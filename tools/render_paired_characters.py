"""Render paired character previews from converted original RallyTT FBX captures.

Example (Blender background mode):
  blender -b --python tools/render_paired_characters.py -- --skill 17 \
    --motions /path/to/converted-original-pairs \
    --character /path/to/7.blend --output /path/to/rendered-frames

Input GLBs must preserve the paired world coordinates and the frame-zero T pose.
The output uses every second source frame at 30 fps (15 preview frames/second).
No simulator alignment or independently normalized root trajectories are applied.
"""
import bpy,math,sys,json
from pathlib import Path
from mathutils import Vector,Matrix,Quaternion
import argparse
parser=argparse.ArgumentParser(description="Retarget the original paired capture onto two matching Mixamo characters.")
parser.add_argument('--skill',type=int,required=True,choices=(17,18,19,20))
parser.add_argument('--motions',type=Path,required=True,help='Directory containing cat17_player1.glb etc.; converted original FBX, with rest pose at frame 0.')
parser.add_argument('--character',type=Path,required=True,help='Blender character asset with Mixamo rig and right-hand paddle.')
parser.add_argument('--output',type=Path,required=True)
parser.add_argument('--probe',action='store_true')
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
skill=args.skill; BASE=args.motions; OUT=args.output/f'skill-{skill}' 
OUT.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=str(args.character))
s=bpy.context.scene;s.render.fps=30;s.render.fps_base=1.0; A=bpy.data.objects['Armature']
def tree(o):return [o]+[n for c in o.children for n in tree(c)]
bpy.ops.object.select_all(action='DESELECT')
for o in tree(A):o.select_set(True)
bpy.context.view_layer.objects.active=A;bpy.ops.object.duplicate(linked=False);B=bpy.context.view_layer.objects.active
sources=[]
for p in (1,2):
 before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=str(BASE/f'cat{skill}_player{p}.glb'))
 objs=list(set(bpy.data.objects)-before);sources.append({o.name.split('.')[0]:o for o in objs})
print('RANGES',[(o.name,tuple(o.animation_data.action.frame_range)) for o in sources[0].values() if o.animation_data and o.animation_data.action],flush=True)
s.frame_set(0);bpy.context.view_layer.update();restsrc=[{n:o.matrix_world.to_quaternion().copy() for n,o in src.items()} for src in sources]
# A common world frame for both captured players; preserve all original spatial transforms.
for arm in (A,B):
 arm.animation_data_clear();arm.rotation_mode='QUATERNION';arm.rotation_quaternion=Quaternion((1,0,0),math.pi/2);arm.scale=(.44,)*3;arm.location=(0,0,0)
 for pb in arm.pose.bones:
  pb.location=(0,0,0);pb.rotation_mode='QUATERNION';pb.rotation_quaternion=(1,0,0,0);pb.scale=(1,1,1)
for o in s.objects:
 if o.type=='MESH' and o.name.lower().split('.')[0] in ('eyes','eyelashes'):o.hide_render=True
mapping={'Hips':'Hips','Spine':'Spine','Spine1':'Spine1','Spine2':'Spine3','Neck':'Neck','Head':'Head'}
for side in ('Left','Right'):
 for n in ('Shoulder','Arm','ForeArm','Hand','UpLeg','Leg','Foot','ToeBase'):mapping[side+n]=side+n
# Source bones and target bones have different local axes. Set each destination's global
# orientation from the source rest-to-pose transform, then solve its local rotation once.
def drive(arm,src,ref):
 qa=arm.matrix_world.to_quaternion(); qi=qa.inverted(); actual={}
 for pb in arm.pose.bones:
  bn=pb.name.split(':')[-1];qr=pb.bone.matrix_local.to_quaternion();ps=pb.parent
  parent=actual[ps.name] if ps else Quaternion()
  pr=ps.bone.matrix_local.to_quaternion() if ps else Quaternion()
  if bn in mapping and mapping[bn] in src:
   name=mapping[bn];delta=src[name].matrix_world.to_quaternion() @ ref[name].inverted()
   desired=qi @ delta @ qa @ qr
   local=qr.inverted() @ pr @ parent.inverted() @ desired
  else:local=Quaternion()
  # A closed grip for the paddle prop; source capture does not record finger articulation.
  if bn.startswith('RightHand') and bn not in ('RightHand',):
   if any(d in bn for d in ('Index','Middle','Ring','Pinky')):local=Quaternion((1,0,0),math.radians(48 if bn.endswith('1') else 58))
  pb.rotation_quaternion=local
  actual[pb.name]=parent @ pr.inverted() @ qr @ local
 hip=arm.data.bones['mixamorig:Hips'].head_local
 # Root source translation is in metres; target mesh is uniformly scaled to the source height.
 arm.location=src['Hips'].matrix_world.translation-(qa @ (hip*.44))

# Preserve the full synchronized timeline, excluding the importer's rest frame 0.
hi=max(float(o.animation_data.action.frame_range[1]) for src in sources for o in src.values() if o.animation_data and o.animation_data.action)
frames=list(range(1,int(hi)+1,2)); print('TIMELINE',hi,len(frames),flush=True)
if args.probe:frames=[1,int(hi*.3),int(hi*.65)]
for o in list(s.objects):
 if o.type in ('CAMERA','LIGHT'):bpy.data.objects.remove(o,do_unlink=True)
for name,loc,power in [('Key',(0,-4,6),900),('Fill',(4,3,5),600)]:
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.size=6;o=bpy.data.objects.new(name,d);s.collection.objects.link(o);o.location=loc
s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs['Color'].default_value=(.8,.85,.9,1);s.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.5
bpy.ops.mesh.primitive_plane_add(size=200);floor=bpy.context.object;mat=bpy.data.materials.new('Floor');mat.diffuse_color=(.84,.87,.91,1);floor.data.materials.append(mat)
cd=bpy.data.cameras.new('Camera');cam=bpy.data.objects.new('Camera',cd);s.collection.objects.link(cam);s.camera=cam;cd.type='ORTHO'
# Fit the pair in the unchanged source world; an oblique sideline camera shows both players.
points=[]
for f in range(1,int(hi)+1,4):
 s.frame_set(f);bpy.context.view_layer.update()
 for src in sources:
  points.extend(o.matrix_world.translation.copy() for n,o in src.items() if n not in ('RootNode','Reference'))
lo=Vector(tuple(min(p[i] for p in points) for i in range(3)));hiP=Vector(tuple(max(p[i] for p in points) for i in range(3)));target=(lo+hiP)*.5
cam.location=target+Vector((7,-3,2.4));cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();bpy.context.view_layer.update();inv=cam.matrix_world.inverted();proj=[inv@p for p in points];aspect=800/450
cd.ortho_scale=max(max(p.x for p in proj)-min(p.x for p in proj)+.8,(max(p.y for p in proj)-min(p.y for p in proj)+.5)*aspect)*1.12
s.render.engine='BLENDER_EEVEE';s.render.resolution_x=800;s.render.resolution_y=450;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG'
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
for i,f in enumerate(frames):
 s.frame_set(f);bpy.context.view_layer.update()
 for arm,src,ref in zip((A,B),sources,restsrc):drive(arm,src,ref)
 bpy.context.view_layer.update()
 if i==0:print('ROOTS',[(tuple(src['Hips'].matrix_world.translation),tuple(arm.matrix_world @ arm.pose.bones['mixamorig:Hips'].head)) for arm,src in zip((A,B),sources)],flush=True)
 s.render.filepath=str(OUT/f'{i:04d}.png');bpy.ops.render.render(write_still=True)
 if i==0:
  for arm in (A,B):
   shoes=[o for o in arm.children_recursive if o.type=='MESH' and o.name.startswith('Shoes')]
   for o in shoes:
    ev=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me=ev.to_mesh();print('SHOESZ',min((ev.matrix_world @ v.co).z for v in me.vertices),flush=True);ev.to_mesh_clear()
(OUT/'timing.json').write_text(json.dumps({'fps':s.render.fps,'stride':2,'source_end':hi,'frames':len(frames)}))
print('DONE',skill,len(frames),flush=True)
