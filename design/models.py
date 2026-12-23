"""Run with blender -b --factory-startup --python design/models.py"""
from pathlib import Path
from math import sin,cos,tau,pi
import bpy
from mathutils import Vector
root=Path(__file__).resolve().parent
def reset():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()
def save(name):
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(root/(name+'.blend')),compress=True)
    bpy.ops.export_scene.gltf(filepath=str(root.parent/'public'/'models'/(name+'.glb')),export_format='GLB',export_apply=True,export_cameras=False,export_lights=False)
def mesh(name,vertices,faces):
    m=bpy.data.meshes.new(name)
    m.from_pydata(vertices,[],faces)
    m.update()
    obj=bpy.data.objects.new(name,m)
    bpy.context.collection.objects.link(obj)
    return obj
reset()
# Five continuous folded titanium fins around a common trefoil.
def spine(t):
    r=1.86+.69*cos(3*t)
    return Vector((r*cos(2*t),1.04*sin(3*t),r*sin(2*t)))
N,M=384,20
verts=[]
faces=[]
for band in range(-2,3):
    offset=len(verts)
    for i in range(N):
        t=tau*i/N
        center=spine(t)
        tangent=(spine(t+.001)-spine(t-.001)).normalized()
        u=tangent.cross(Vector((0,1,0))).normalized()
        v=tangent.cross(u)
        twist=3*t+.52*sin(3*t)+.3
        a=cos(twist)*u+sin(twist)*v
        b=-sin(twist)*u+cos(twist)*v
        # The outer blades flare as the spine rounds each bend.
        width=(.73+.115*cos(3*t))*(1-.057*band**2)
        for j in range(M):
            s=tau*j/M
            x=width*cos(s)
            y=band*(.243+.045*sin(3*t))+.088*sin(s)+.19*x*x
            verts.append(center+x*a+y*b)
            k=(i+1)%N
            l=(j+1)%M
            faces.append(tuple(offset+q for q in (i*M+j,i*M+l,k*M+l,k*M+j)))
knot=mesh('Phase',verts,faces)
uv=knot.data.uv_layers.new()
for p in knot.data.polygons:
    p.use_smooth=True
    i,j=divmod(p.index,M)
    for idx,(x,y) in zip(p.loop_indices,[(i,j),(i,j+1),(i+1,j+1),(i+1,j)]):
        uv.data[idx].uv=(x/N,y/M)
save('phase')
reset()
def box(name,pos,size,bevel=.025,parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos)
    obj=bpy.context.object
    obj.name=name
    obj.dimensions=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        mod=obj.modifiers.new('Machined edge','BEVEL')
        mod.width=bevel
        mod.segments=4
        mod.harden_normals=True
    obj.parent=parent
    return obj
box('Chassis',(0,0,0),(4.8,3.14,.16),.074)
box('KeyboardWell',(0,.51,.084),(4.19,1.71,.021),.009)
box('PadBorder',(0,-.93,.08),(1.64,.99,.01),.005)
box('Pad',(0,-.93,.085),(1.617,.97,.008),.003)
box('Lip',(0,-1.561,.047),(.75,.026,.047),.012)
keys=[]
for row in range(6):
    widths=[1]*14
    if row==5: widths=[1,1,1,1,6,1,1,1,1]
    if row in [2,3,4]:widths=[1.5]+[1]*11+[1.5]
    x=-2.03
    for w in widths:
        keys.append(box('Key',(x+w*.145,1.19-row*.272,.11),(w*.29-.035,.234,.046),.013))
        x+=w*.29
bpy.ops.object.select_all(action='DESELECT')
for obj in keys:
    obj.select_set(True)
bpy.ops.object.join()
bpy.context.object.name='Keys'
for x in (-1.59,1.59):
    box('Hinge',(x,1.48,.11),(.72,.14,.13),.04)
for x in (-2.393,2.393):
    for y in (.58,1.02):
        box('Port',(x,y,0),(.022,.27,.058),.01)
bpy.ops.object.empty_add(location=(0,1.48,.115))
lid=bpy.context.object
lid.name='Lid'
box('Cover',(0,0,1.56),(4.8,.1,3.12),.049,lid)
box('Glass',(0,-.05,1.56),(4.744,.021,3.065),.01,lid)
screen=mesh('Display',[(-2.30,-.062,.135),(2.30,-.062,.135),(2.30,-.062,3.01),(-2.30,-.062,3.01)],[(0,1,2,3)])
screen.parent=lid
uv=screen.data.uv_layers.new()
for i,pt in enumerate([(0,0),(1,0),(1,1),(0,1)]):uv.data[i].uv=pt
box('Lens',(0,-.065,3.055),(.042,.015,.042),.007,lid)
lid.rotation_euler.x=-.19
save('laptop')
